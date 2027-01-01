---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7696f27e6b7a920943d731c3c502f999f1eac5c91e8b73cd21e820166ea159d6
title: Clean Data (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_build_tool_clean_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_clean_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea27d44aad543d41c26de0b441c7d40a65c6330363d3572d2d94bcd63e2ba7e3
description: For the managed package runtime, the Omnistudio Build Tool includes a script to help find and eliminate incorrect data.
products:
  - Omnistudio
release: "264"
---
# Clean Data (Managed Package)

For the managed package runtime, the Omnistudio Build Tool includes a script to help find and eliminate incorrect data.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Run the script with this command:

```
vlocity -propertyfile <propertyfile> -job <job> cleanOrgData
```

This Node.js script adds global keys to all SObjects that are missing them and deletes a number of stale data records.