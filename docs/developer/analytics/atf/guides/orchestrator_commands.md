---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: afaedab6441f458e73cf49e4ef2f77d43d36d1fdef8834d074ab83397db34302
title: Salesforce Orchestrator Commands
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/orchestrator_commands.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/orchestrator_commands.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90073638ef537c63deb714c42777a50c1597f23a1a28e3898509503547856fbc
products:
  - CRM Analytics
---
# Salesforce Orchestrator Commands

An overview of the Orchestrator commands available in the Salesforce CLI.

## Global Flags

All commands support these global flags:

| Flag | Type | Description |
|------|------|-------------|
| `--json` | boolean | Format output as json. |
| `--flags-dir` | option | Import flag values from a directory. |

## Command Format

All commands use the space-separated format in the current SF CLI:

[**App Commands**](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/orchestrator_app_commands.md)
- `sf orchestrator app create`
- `sf orchestrator app delete`
- `sf orchestrator app display`
- `sf orchestrator app list`
- `sf orchestrator app update`

[**Template Commands**](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/orchestrator_template_commands.md)
- `sf orchestrator template create`
- `sf orchestrator template delete`
- `sf orchestrator template display`
- `sf orchestrator template list`
- `sf orchestrator template update`

**Note:** The colon-separated format (e.g., `orchestrator:app:create`) is not supported in the current SF CLI.

## Plugin Information

- **Plugin Name:** @salesforce/plugin-orchestrator
- **Plugin Type:** core
- **Version:** 1.0.0
- **State:** preview (all commands)
- **ESM:** true (all commands)
- **JSON Flag Support:** true (all commands)
