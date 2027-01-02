---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1c65ed307964329fc3eb55845e44e8cca74ba58f7c86a118274064c45e90029
title: System Requirements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-setup/guides/sfdx-setup/sfdx-setup-sys-req.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-sys-req.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc8ba4087980ee210e148f0c27eac516ecfd245ca1824d39a69c55a9f48ccb26
products:
  - Salesforce Platform
---

# System Requirements

Review these system requirements to get the most out of Salesforce CLI and developer tools.

## Operating Systems

Salesforce CLI supports the following operating systems.

- Windows—Windows 8.1 and Windows Server 2012 (64-bit) or later
- Mac—macOS 13.5 or later (Intel and M1)
- Linux—Ubuntu 20.04

## Code Editor or IDE

You can use any code editor. We recommend that you use Visual Studio Code (VS Code) and install the [Salesforce Extensions for VS Code](https://marketplace.visualstudio.com/items?itemName=salesforce.salesforcedx-vscode) that are designed for development on Salesforce Platform.

**note:** If you’re using Salesforce Extensions for VS Code, keep in mind that some CLI commands are unavailable in the command palette. If you can’t find a command in VS Code, run it in the integrated terminal.

## API Enabled System Permission in Your Org

If you're using Salesforce CLI to interact with an org, the CLI requires the "API Enabled" system permission, which provides programmatic access to your org's information. If you’re unable to run CLI commands against your org, ask your Salesforce admin to enable this permission.

## Version Control System

You can use any version control system (VCS). We recommend that you use GitHub to take advantage of the samples in our GitHub repository.

## Node.js

We bundle Node.js in each operating system-specific Salesforce CLI installer. We include the version of Node.js with [Active LTS status](https://nodejs.org/en/about/previous-releases) and update it in tandem with the Node.js release schedule.

If you prefer to install Salesforce CLI using `npm`, we recommend you also use the Active LTS version of Node.js. The minimum supported Node.js version is defined in the `engines` field of the Salesforce CLI [package.json](https://github.com/salesforcecli/cli/blob/main/package.json). You can also check it by running `npm view @salesforce/cli engines`.

## Salesforce CLI Version Support

Salesforce supports only the most current version of Salesforce CLI. See the [Salesforce CLI Release Notes](https://github.com/forcedotcom/cli/blob/main/releasenotes/README.md) for the latest version information.

**See Also**

- [_Salesforce Extensions for Visual Studio Code_](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide)
