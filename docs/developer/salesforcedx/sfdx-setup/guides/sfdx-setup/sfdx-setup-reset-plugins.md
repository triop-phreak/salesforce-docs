---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a4f211672561dbb1050bf62d23b23c8f71308b91b4274c4630a7d070183c83a
title: Quickly Uninstall All Non-Core Plugins
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-setup/guides/sfdx-setup/sfdx-setup-reset-plugins.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-reset-plugins.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01c0fee5bbbda2e1aeb05546016625c5f2ddb79cae9739cafa96fefe3b0a67c2
products:
  - Salesforce Platform
---

# Quickly Uninstall All Non-Core Plugins

Sometimes you want to quickly uninstall all the non-core Salesforce CLI plugins that were installed after you first installed the CLI.

Examples of non-core plugins include:

- Third-party plugins that you explicitly installed with the `plugins install` command.
- JIT plugins that were automatically installed when you ran one of their commands.
- Local plugins that you linked with the `plugins link` command.

To uninstall all non-core plugins, run this command.

```nolang
sf plugins reset
```

After the command finishes, you’re left with only the core Salesforce CLI plugins, as if you had installed the CLI from scratch.

To uninstall, then reinstall, all non-core plugins, specify the `--reinstall` flag.

```nolang
sf plugins reset --reinstall
```

To remove all package manager-related files and directories (`node_modules`, `package.json`, `yarn.lock`, `package-lock.json`) from Salesforce CLI's internal data directory, specify the `--hard` flag.

```nolang
sf plugins reset --hard
```
