# opencode-plugins

Public OpenCode plugins by Alexander Rudich.

## Plugins

| Plugin | Description |
| --- | --- |
| [`opencode-windows-utf8-shell`](./packages/windows-utf8-shell) | Forces UTF-8 for shell commands in Windows PowerShell 5.1 |

## Install

Install directly from GitHub with OpenCode CLI:

```sh
opencode plugin add 'github:Alexrudich/opencode-plugins#main::path:packages/windows-utf8-shell'
```

Or add it manually to `opencode.json`:

```json
{
  "plugins": ["github:Alexrudich/opencode-plugins#main::path:packages/windows-utf8-shell"]
}
```

No npm account or package publishing is required. OpenCode installs npm-compatible Git package specs itself.

## Development

Each plugin lives under `packages/<name>`. See the plugin README for details.

## License

MIT
