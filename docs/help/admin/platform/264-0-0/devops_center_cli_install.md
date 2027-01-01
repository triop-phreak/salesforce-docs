---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb2f5b4f7377bfc19e3d6aedd07fb903ffdd7b445a1dbd282ff07e55be0b8de8
title: (Optional) Install Salesforce CLI DevOps Center Plugin (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_cli_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_cli_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c58cc1418aa922d86a9d11578cf6d4dde30da8ecd176219fb546376dba69cd3f
description: Install the Salesforce CLI DevOps Center plugin to perform DevOps Center actions on the command line for developers who plan to work outside of DevOps Center or want to automate tasks. We plan to roll out new commands over time. The first set of commands support the ability to deploy changes to a pipeline environment and perform a validate-only deployment.
products:
  - Salesforce Platform
release: "264"
---
# (Optional) Install Salesforce CLI DevOps Center Plugin (Beta)

Install the Salesforce CLI DevOps Center plugin to perform DevOps Center actions on the command line for developers who plan to work outside of DevOps Center or want to automate tasks. We plan to roll out new commands over time. The first set of commands support the ability to deploy changes to a pipeline environment and perform a validate-only deployment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/images/icon_note.png)

Note This feature is a Beta Service. Customer may opt to try such Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms](https://www.salesforce.com/company/legal/agreements/).

The DevOps Center CLI plugin is compatible with DevOps Center package version 6.0 or later. Salesforce CLI releases on a weekly basis. See the [Salesforce CLI Release Notes](https://github.com/forcedotcom/cli/blob/main/releasenotes/README.md) for information on the timing for the official release of the DevOps Center plugin.

To use the DevOps Center CLI commands, you must:

- Be assigned the DevOps Center Release Manager permission set. This permission set enables you to perform promotions. See [Assign the DevOps Center Permission Sets](https://help.salesforce.com/s/articleView?id=platform.devops_center_assign_permsets.htm&release=264.0.0&type=5 "Assign permission sets to everyone working on your project in DevOps Center. Consider who must change project-level settings (such as adding another work environment) and who needs access to only work items.") for details.
- Authorize the org in which DevOps Center is installed. The easiest way to authorize an org is with the `org login web` command. See [Authorization](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_auth.htm) in the Salesforce DX Developer Guide for details.

To install and configure Salesforce CLI, see [Salesforce CLI Setup Guide](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_intro.htm). After you install Salesforce CLI, the DevOps Center plugin is installed the first time you run a DevOps Center CLI command. If you already have the CLI installed or want to proactively install the plugin, run this command:

```
sf plugins install @salesforce/plugin-devops-center
```

#### See Also

- [_Salesforce CLI Command Reference_: sf project deploy pipeline](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_project_commands_unified.htm)
- [_Salesforce Help_: Deploy Changes Using Salesforce CLI](https://help.salesforce.com/s/articleView?id=platform.devops_center_deploy_changes_cli.htm&type=5&language=en_US)