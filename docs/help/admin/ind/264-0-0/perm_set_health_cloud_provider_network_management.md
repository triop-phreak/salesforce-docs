---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bd202564c101492372fdc70f41e40c9d1648ae8364c174f9c09bdfc35e2411a
title: Provider Network Management Permission Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/perm_set_health_cloud_provider_network_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.perm_set_health_cloud_provider_network_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 942078a2a743b05dacccc8253f5cd73fe47b999547dad9a78c674afa89f0fee0
description: The Health Cloud Provider Network Management permission set grants access to provider management objects so users can manage recruiting, credentialing, networking, and contracting.
products:
  - Health
release: "264"
---
# Provider Network Management Permission Set

The Health Cloud Provider Network Management permission set grants access to provider management objects so users can manage recruiting, credentialing, networking, and contracting.

To use the Provider Network Management features of Health Cloud, assign both the Provider Network Management permission set and the Health Cloud Foundation permission set to your users.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Provider Network Management is available in Enterprise and Unlimited editions of Health Cloud provisioned with the Health Cloud Provider Network Management Add-On license.

The Health Cloud Provider Network Management permission set gives users Read/Create/Edit/Delete access to data in these objects:

- Application Case
- Individual Application
- Insurance Policy
- Person Employment
- Provider Network Tier
- Provider Network Contract
- Care Fee Schedule Item
- Fee Schedule Definition
- Contract Payment Agreement
- Standard Care Fee Agreement
- Categorized Care Fee Agreement
- Capitation Care Fee Agreement
- Shared Saving Payment Agreement
- Percentile Care Fee Agreement
- Bundled Care Fee Agreement
- Preventive Care Agreement

The Health Cloud Provider Network Management Add On license also adds new fields to these objects, which are included in the Health Cloud Foundation permission set:

- Business License
- Care Provider Adverse Action
- Person Education

#### See Also

- [View and Assign Health Cloud Permission Sets and Permission Set Licenses](https://help.salesforce.com/s/articleView?id=ind.admin_permissionset_licenses_assign.htm&release=264.0.0&type=5 "Permission sets give users access to objects and fields, custom metadata, and other app and system settings. Permission set licenses grant users access to features that aren’t included in their user license. To work in Health Cloud, users need the appropriate permission sets and permission set licenses.")