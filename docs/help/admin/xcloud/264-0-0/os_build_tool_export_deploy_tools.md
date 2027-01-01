---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 006e06d06aa9a2a3791be6c8556d7816989af60742c2e2db16bfbb17eb652c2e
title: Export and Deployment Tools (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_build_tool_export_deploy_tools.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_export_deploy_tools.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d4c986c7ff3ba02ca17abae0bfb3e332b9c25a1cf7cdc74d113ad20cabfd9c0
description: For the managed package runtime, use the correct command syntax and specify the proper data pack type. Use a job file to define the export and deploy process settings.
products:
  - Omnistudio
release: "264"
---
# Export and Deployment Tools (Managed Package)

For the managed package runtime, use the correct command syntax and specify the proper data pack type. Use a job file to define the export and deploy process settings.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

## Command Syntax

Use this syntax for commands:

```
vlocity packExport -sfdx.username <username> -job <filepath>
```

## Job File

The job file defines the project location and various settings, including data pack types for running data pack export and deploy processes.