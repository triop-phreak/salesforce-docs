---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acaeb6f709dea7e35e1ecab974956ad1f8b76420655c0124bcb36e75528744c6
title: Validate Local Data (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_build_tool_validate_local_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_validate_local_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 720d0bf6b59edaca9a7746c831d2647eca8e4aed39eae3916795dec890083e37
description: For the managed package runtime, to detect missing and duplicate global keys in the local files that have been exported, use the validateLocalData command.
products:
  - Omnistudio
release: "264"
---
# Validate Local Data (Managed Package)

For the managed package runtime, to detect missing and duplicate global keys in the local files that have been exported, use the validateLocalData command.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For best results, test the deployment directly in the org.

Another way to find potential issues is to see if recently deployed data matches what was just exported. To check the current local data against the data that exists in the org that you deployed to, run this command:

```
vlocity -propertyfile build_uat.properties -job Example.yaml packGetDiffs
```

This command provides a list of files that are different locally than in the org..