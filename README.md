# opencode-plugins

Public OpenCode plugins by Alexander Rudich.

## Plugins

| Plugin | Description |
| --- | --- |
| [`opencode-windows-utf8-shell`](./packages/windows-utf8-shell) | Forces UTF-8 for shell commands in Windows PowerShell 5.1 |

## Install

### npm

```sh
opencode plugin add opencode-windows-utf8-shell@latest
```

Or add the package manually to `opencode.json`:

```json
{
  "plugins": ["opencode-windows-utf8-shell@latest"]
}
```

### From this repository

```sh
opencode plugin add 'github:Alexrudich/opencode-plugins#main::path:packages/windows-utf8-shell'
```

## Development

Each plugin lives under `packages/<name>`. See the plugin README for details.

## License

MIT
