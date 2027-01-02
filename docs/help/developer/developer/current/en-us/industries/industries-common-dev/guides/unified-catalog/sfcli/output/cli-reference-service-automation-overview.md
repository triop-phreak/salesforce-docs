---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b1e46aaeb4de572c343bcdc39fcb0f3ca532efdcb54e80bcc5b9db976d0d242
title: Salesforce Service Automation CLI Plugin Command Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/unified-catalog/sfcli/output/cli-reference-service-automation-overview.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/cli-reference-service-automation-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a843a05b2d177a0222f8c5c426dab08d14b9e124addaf4cc607f68b5e40d6c2
products:
  - Industry Solutions
---

# Salesforce Service Automation CLI Plugin Command Reference

The command reference contains information about the Salesforce CLI commands for the Service Automation plugin and their flags.

The `sf` section contains information about the `sf`-style commands, which became generally available in July 2023. See this [developer blog post](https://developer.salesforce.com/blogs/2023/07/salesforce-cli-sf-v2-is-here) for more information about Salesforce CLI `sf` (v2).

## Getting Started

Service automation transforms manual tasks into orchestrated workflows—from intake forms to fulfillment—delivering consistency, scalability, and speed. A Service Process combines Data (records) and Metadata (code and configuration). Migrating a process from Sandbox to Production typically requires manual export and deployment of interdependent components—an error-prone and time-consuming approach that can compromise tested configurations.

This plugin automates the extraction and deployment of Service Process, ensuring faster, safer deployments where the validated golden copy is exactly what reaches Production.Supported Metadata Types

- Service Process Attributes (anchor, custom, content)
- Intake Flow
- Fulfillment Flow
- Preprocessor (Apex class must already exist in the target org)

Prerequisite: All other dependencies (for example, Apex used in flows, Unified Catalog content definition whitelisting) must already exist in the target org.

## Before You Begin

- Install and authenticate the [Salesforce CLI](https://developer.salesforce.com/tools/sfdxcli).
- Ensure your target org supports the Service Process API (minimum API version 66.0).

## Install the Plugin

Use this command to install the plugin.



```nolang
sf plugins install @salesforce/plugin-service-automation
```

Use this command to install a specific version.



```nolang
sf plugins install @salesforce/plugin-service-automation@x.y.z
```

## Run the Plugin

After installation, use the `sf service-process` topic:



```nolang
# List Service Processes in an org
sf service-process list -o YOUR_ORG_ALIAS

# Retrieve a Service Process zip to an org
sf service-process retrieve -i 0SPxx0000008ABC -o devSandbox -d ./sp-artifacts

# Deploy a retrieved Service Process zip to an org
sf service-process deploy -z ./service-process.zip -o prod
```

- **[sf](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/cli-reference-service-automation.md)**

  Commands to manage Salesforce DX projects, create and manage scratch orgs and sandboxes, synchronize source to and from orgs, create and install packages, and more.

- **[Help for sf Commands](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/cli-reference-help-service-automation.md)**

  The `-h` and `--help` flags show details about `sf` topics and their commands.
