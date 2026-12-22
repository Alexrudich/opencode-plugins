# opencode-windows-utf8-shell

OpenCode plugin that forces UTF-8 output for the `shell` tool on Windows with Windows PowerShell 5.1.

## Problem

OpenCode runs Windows PowerShell 5.1 with console code page 866. Cyrillic and other non-ASCII output (localized errors, git messages, native command output, parse errors) can become garbled.

## What it does

- Hooks `ctx.shell.hook("create.before")` in an OpenCode V2 plugin.
- Runs only on Windows and only for `powershell.exe`; PowerShell 7 (`pwsh`), Linux, and macOS are left untouched.
- Wraps the original command in an ASCII-only bootstrap and passes it as Base64 to a PowerShell script block.
- Enables UTF-8 (`Console.OutputEncoding`, `$OutputEncoding`, `chcp 65001`) before parsing the original script, so even syntax errors are readable.
- Preserves `$LASTEXITCODE` and the process exit code.
- Uses an idempotency marker to avoid double wrapping.

## Install

Install directly from GitHub with OpenCode CLI:

```sh
opencode plugin add 'github:Alexrudich/opencode-plugins#main::path:packages/windows-utf8-shell'
```

Or add it manually to `~/.config/opencode/opencode.json`:

```json
{
  "plugins": ["github:Alexrudich/opencode-plugins#main::path:packages/windows-utf8-shell"]
}
```

No npm account or package publishing is required. OpenCode installs npm-compatible Git package specs itself.

Update with:

```sh
opencode plugin update
```

## Requirements

- OpenCode with V2 plugin API (V2 server plugin `setup(ctx)`).
- Windows PowerShell 5.1 (`powershell.exe`) on Windows. The plugin is a no-op elsewhere.

## License

MIT
