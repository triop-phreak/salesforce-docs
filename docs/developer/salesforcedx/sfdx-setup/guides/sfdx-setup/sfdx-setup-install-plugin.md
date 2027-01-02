---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 981058fca1bc7a5421cccc5c2db41f2be6fb08e236c7b48142ef67f81041359e
title: Install a CLI Plugin
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-setup/guides/sfdx-setup/sfdx-setup-install-plugin.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-install-plugin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39f12d3bd5203a4178330383c5fa94e96e0dad70dfb8b7cd5e3aacfd59ed52d9
products:
  - Salesforce Platform
---

# Install a CLI Plugin

You can extend the functionality of the core Salesforce CLI by installing a plugin, which is a set of CLI commands that are grouped in an npm package. The plugin can come from a variety of providers: Salesforce, a third party, or even one that you create yourself. Salesforce CLI plugin installs work similarly to npm installs.

An example of a non-core plugin provided by Salesforce is [DevOps Center](https://github.com/salesforcecli/plugin-devops-center). The examples in this topic use this plugin.

The typical way to install a plugin is to specify its long name with the `plugins install` command. This method installs the latest release of the plugin. The long name is the `name` property in the plugin’s [`package.json`](https://github.com/salesforcecli/plugin-devops-center/blob/main/package.json) file, such as `@salesforce/plugin-devops-center`.

```nolang
sf plugins install @salesforce/plugin-devops-center
```

To install a specific release of a plugin, specify its tag with the `@` character after the long name.

```nolang
sf plugins install @salesforce/plugin-devops-center@1.2.27
```

**See Also**

- [_Salesforce DevOps Center Documentation_](https://help.salesforce.com/s/articleView?id=platform.devops_center_overview.htm)
- [_npm Documentation:_ npm install](https://docs.npmjs.com/cli/v10/commands/npm-install)
- [_sf Plugin Developer Guide_](https://github.com/salesforcecli/cli/wiki)
