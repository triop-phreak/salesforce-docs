---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5debfc4e0de6a0a404a14658590d0197414610a5bcbb0ea78feea01de13c5896
title: Tools and Processes for Troubleshooting (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_build_tool_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2349a75b87b927106738ff178e813b7ba649d90c0285c85fd2c965dff1ac916b
description: For the managed package runtime, the Omnistudio Build Tool includes various tools and processes for troubleshooting, including log files, errors, and a script for cleaning data.
products:
  - Omnistudio
release: "264"
---
# Tools and Processes for Troubleshooting (Managed Package)

For the managed package runtime, the Omnistudio Build Tool includes various tools and processes for troubleshooting, including log files, errors, and a script for cleaning data.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)

Important After you export your data, validate that it’s ready for deployment. To prevent duplicate data from being uploaded, the Build Tool relies on unique data in fields across the different objects.

- **[Log Files (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_log_files.htm&release=264.0.0&type=5)**  
    For the managed package runtime, three log files are generated for every command run.
- **[Errors (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_errors.htm&release=264.0.0&type=5)**  
    For the managed package runtime, review error messages provided by the Omnistudio Build Tool.
- **[Clean Data (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_clean_data.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Omnistudio Build Tool includes a script to help find and eliminate incorrect data.
- **[External IDs and Global Keys (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_global_keys.htm&release=264.0.0&type=5)**  
    For the managed package runtime, most objects that are being deployed have a field or set of fields that are used to find unique records like an External Id in Salesforce. For many objects, the Global Key field is used. If a deployment finds one object that matches the global key, it overwrites that object during deploy.
- **[Validate Local Data (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_validate_local_data.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to detect missing and duplicate global keys in the local files that have been exported, use the validateLocalData command.