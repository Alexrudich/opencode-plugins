// OpenCode V2 server plugin: force UTF-8 for Windows PowerShell 5.1 shell calls.
//
// The original command is wrapped in an ASCII-only bootstrap and passed to the
// inner script as Base64. UTF-8 is enabled before the inner script is parsed,
// so both regular Cyrillic output and parse errors are decoded correctly.

const MARKER = "$__opencode_utf8_shell=1";

const UTF8_PREFIX =
  `${MARKER}; ` +
  "[Console]::OutputEncoding=[System.Text.UTF8Encoding]::new($false); " +
  "$OutputEncoding=[Console]::OutputEncoding; chcp 65001 > $null; ";

const isWindowsPowerShell = (shell) =>
  process.platform === "win32" && /(^|[\\/])powershell(\.exe)?$/i.test(shell ?? "");

const wrapCommand = (command) => {
  const encoded = Buffer.from(command, "utf8").toString("base64");
  return (
    UTF8_PREFIX +
    "& ([scriptblock]::Create([Text.Encoding]::UTF8.GetString(" +
    `[Convert]::FromBase64String('${encoded}'))))`
  );
};

export default {
  id: "windows-utf8-shell",
  async setup(ctx) {
    await ctx.shell.hook("create.before", (event) => {
      if (!isWindowsPowerShell(event.shell)) return;
      if (event.command.includes(MARKER)) return;
      event.command = wrapCommand(event.command);
    });
  },
};
