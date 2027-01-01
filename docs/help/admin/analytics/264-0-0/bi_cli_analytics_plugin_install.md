---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 748d33956bf700ead763016f2bb9e2abbcb9f3f8e7233cc2c63abb4b14e2b0e2
title: Install the Analytics CLI Plugin
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_cli_analytics_plugin_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_cli_analytics_plugin_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5dcac136c91322d941492d1a824b40ffefd03f8981a2b9b15ce0ade049e77d94
description: Follow these steps to set up the Analytics plugin for Salesforce command-line interface (CLI) for your CRM Analytics development project.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Install the Analytics CLI Plugin

Follow these steps to set up the Analytics plugin for Salesforce command-line interface (CLI) for your CRM Analytics development project.

1. Enable Dev Hub in your org so you can create and manage scratch orgs from the command line. See [Enable Dev Hub in Your Org](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-setup-enable-devhub.html).
2. Install the Salesforce CLI. See [Install the Salesforce CLI](https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-install-cli.html).
3. Create a Salesforce Developer Experience (SFDX) project. See [Create a Salesforce DX Project](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ws-create-new.html).
4. Create a scratch org. See [Create Scratch Orgs](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-scratch-orgs-create.html).
5. Install the CLI Analytics plugin by running the command `sf plugins install @salesforce/analytics`.
6. Verify the installation by listing the available CRM Analytics commands. Run the command `sf analytics --help`.

For an overview and examples of commonly used CLI commands for managing CRM Analytics assets, refer to the [Salesforce Analytics CLI Plugin Command Reference](https://developer.salesforce.com/docs/analytics/bi-dev-guide-cli-reference/guide/bi-cli-reference.html).