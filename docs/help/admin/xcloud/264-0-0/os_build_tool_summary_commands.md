---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b065435b6c3bbf6de8bde11c63663a4e9d580d23ea3bf62e3258a125fd56f5c6
title: Build Tool Commands for Deploying Omnistudio Data Between Orgs (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_build_tool_summary_commands.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_summary_commands.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7561b46b016da0b6979c2231be71db21d8d8cfeb23637332c3602ac06431705a
description: For the managed package runtime, use two Build Tool commands to deploy Omnistudio data from a source org to a target org.
products:
  - Omnistudio
release: "264"
---
# Build Tool Commands for Deploying Omnistudio Data Between Orgs (Managed Package)

For the managed package runtime, use two Build Tool commands to deploy Omnistudio data from a source org to a target org.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

```
# Source Org
vlocity -sfdx.username source_org@vlocity.com -job EPC.yaml packExport
vlocity -sfdx.username source_org@vlocity.com -job EPC.yaml packRetry # If any errors
```

```
# Target Org
vlocity -sfdx.username target_org@vlocity.com -job EPC.yaml packDeploy
vlocity -sfdx.username target_org@vlocity.com -job EPC.yaml packRetry # If any errors
```

The Build Tool adds the Build Tool path within sfdx-project.json. If the Build Tool is executed within an SFDX project, it’s possible to have multiple package directories. However, if paths within those directories refer to non-Omnistudio components, conflicts can result. When you run the Build Tool, remove all paths to packageDirectories within sfdx-project.json except the path for Omnistudio components, and set the default key to true. For example:

```html
"packageDirectories": [

{

"path": "vlocity-temp/tempDeployLWC/salesforce_sfdx",

"default": true

}

],


```