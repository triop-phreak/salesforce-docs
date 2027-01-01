---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8a6335e299322137cb04ee2ea195357db4a82bbeb4be90f9f4fbad9954dd8d4
title: Do More with External Services Binary File Improvements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_ext_services_enhancements.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_ext_services_enhancements.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64192859026f99216d363d62144d492a00863b3cf6ce9e5b00b418d6db0b75a5
description: External Services now provides a 100-MB file size limit for binary file operations, optional custom filename input in Flow Builder, and smarter file name resolution with a defined priority order.
products:
  - Cross Cloud
release: "262"
---
# Do More with External Services Binary File Improvements

External Services now provides a 100-MB file size limit for binary file operations, optional custom filename input in Flow Builder, and smarter file name resolution with a defined priority order.

**Where:** This change applies to Lightning Experience and Salesforce Classic (not available in all orgs) in Enterprise, Performance, Unlimited, and Developer editions in API version 67.0 and later.

100-MB File Size Limit

The file size limit for binary files is now 100 MB, increased from 16 MB. This limit applies to both Flow and Apex.

Custom File Name Input in Flow Builder

You can now optionally specify a file name for downloaded files directly in Flow Builder by using the new `customFileName` input parameter. You now have control over file naming without relying only on response headers from the external service.

Smarter File Name Resolution

File names are now resolved by using a defined priority order: Custom File Name → Content-Disposition → Content-Type → Action Name. Smarter file name resolution means that a valid filename is guaranteed for downloaded files, improving reliability and predictability in your integrations.

#### See Also

- [_Salesforce Help_: System Limits](https://help.salesforce.com/s/articleView?id=platform.external_services_schema_def_limits.htm&type=5&language=en_US)
- [_Salesforce Help_: External Services OpenAPI 3.0 Schema](https://help.salesforce.com/s/articleView?id=platform.external_services_examples_openapi_3_0.htm&type=5&language=en_US)