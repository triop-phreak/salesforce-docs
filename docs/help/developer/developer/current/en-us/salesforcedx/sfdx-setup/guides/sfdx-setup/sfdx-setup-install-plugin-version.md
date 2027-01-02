---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b81bc3596e836bf322271a83c01ade0dcf1b6f564ac0ad89b4fe89cdd70db1a6
title: Install Other Versions of Salesforce CLI Plugins
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-setup/guides/sfdx-setup/sfdx-setup-install-plugin-version.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-install-plugin-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d18d08f5123077cff4929e9621bc6a4c75c5999bfd75f94869f5ed774f6eed1e
products:
  - Salesforce Platform
---

# Install Other Versions of Salesforce CLI Plugins

Sometimes you want to use a specific version of a plugin. For example, let’s say Salesforce fixed a bug in the `apex run` command. The fix has been released in the associated plugin, but Salesforce hasn’t yet included that plugin release in the current Salesforce CLI. But you want to test the bug fix in your local development environment. Follow these steps to install the version of the plugin that has the fix.

1.  Determine the plugin that contains the command by running the `which` command. This example shows that the `apex run` command is in the `plugin-apex` plugin.

    ```nolang
    sf which apex run
    === apex run

    plugin: @salesforce/plugin-apex
    ```

2.  Find the plugin’s repository with the [Salesforce CLI Status](https://github.com/salesforcecli/status) page. Then navigate to its GitHub repo, such as [@salesforce/plugin-apex](https://github.com/salesforcecli/plugin-apex), which lists all the releases and tags.

3.  Install the version that contains the bug fix. For example, to install version `2.2.22` of the `apex` plugin, run this command:

    ```nolang
    sf plugins install @salesforce/plugin-apex@2.2.22
    ```

    When you now run `sf plugins --core`, the `apex` plugin entry shows the newly installed version rather than `(core)`.

    ```nolang
    apex 2.2.21 (2.2.22)
    ```

4.  When you finish testing, go back to using the current version of the plugin by uninstalling the tagged version.

    ```nolang
    sf plugins uninstall @salesforce/plugin-apex
    ```

    **important:** When you install a specific plugin version using a tag, such as `2.2.22`, you stay with that tag until you explicitly uninstall it.
