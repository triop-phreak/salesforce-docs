---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75b4815f3738201d33d4d5d5e353057c457463321d68e98fe76189642ce8675f
title: Install the Salesforce CLI
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/get-started/get-started-cli.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/get-started-cli.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 751f80bcc2c3a95708dceead6975d2652960e57d7e0f348f8a5dbbf848f2afd0
products:
  - Salesforce Platform
---
# Install the Salesforce CLI

Before you set up your editor and environment for Salesforce DX tools, install the Salesforce CLI. If you want to test components without deploying them to an org, use [Live Preview](https://developer.salesforce.com/docs/platform/lwc/guide/get-started-test-components.md). We recommend installing the new Live Preview experience for improved testing and previewing capabilities.

Use the Salesforce CLI to synchronize source code between your Salesforce orgs and your version control system.

1.  To install the CLI, follow the instructions for your operating system in the [Salesforce CLI Setup Guide](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_install_cli.htm), then return here.
2.  To work with Lightning web components, we recommend the latest version of Salesforce CLI. Check the installed version.

    ```bash
    sf plugins --core
    ```

    The command outputs version numbers. For example:

    ```bash
    @salesforce/cli 2.24.3 (core)
    ```

**See Also**

- [Verify Your Installation And Get Version Information](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_install_cli.htm#sfdx_setup_install_cli_verify)
- [Update Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_update_cli.htm)
