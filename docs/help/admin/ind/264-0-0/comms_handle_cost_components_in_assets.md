---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d51263b210129be02bf727d44092ea4c4c8ad3877387460b599e2f7b5796b879
title: Handle Cost Components in Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_handle_cost_components_in_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_handle_cost_components_in_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85eba24307c3eba9e73b66f66d5b066d3f16560d713cfc0a7b83c4f35a175959
description: When you retrieve Assets to present to an Energy customer, typically for tariff details, it's a best practice to ensure that parent Assets and cost components nest properly.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Handle Cost Components in Assets

When you retrieve Assets to present to an Energy customer, typically for tariff details, it's a best practice to ensure that parent Assets and cost components nest properly.

This Omistudio Data Mapper Extract shows how to exclude cost components from the parent level using this filter:

```
vlocity_cmt__LineNumber__c NOT LIKE "."
```

And include them at the child level using this filter:

```
vlocity_cmt__LineNumber__c LIKE "."
```

![Asset Details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/drgetassetdetails.png)

You can use a similar structure to nest cost components when presenting Opportunities, Quotes, and Orders.