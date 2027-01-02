---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a230e22fe657e8168a8cb5603ed238b25f5d14ee13eced2834e663b0f58bf21
title: Flexible Hierarchy Configuration Fields to Display Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-configuration-fields-to-display.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-configuration-fields-to-display.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dddd9f26288f5087282caf2a3b5a6ba068f0650b6ea7c662c6af3f6a77f492d1
products:
  - Financial Services
---

# Flexible Hierarchy Configuration Fields to Display Details

Output representation of the fields to display for an entity in a flexible hierarchy configuration.

## JSON Example




```nolang
{
  "entityName": "Account",
  "fieldsToDisplay": [
    "Name",
    "BillingCity"
  ],
  "showRelatedContacts": true
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`entityName`|String|API name of the standard object that's included in the configuration.|Big, 68.0|68.0|
|`fieldsToDisplay`|String[]|API names of the fields to display in the graph or grid viewer.|Big, 68.0|68.0|
|`showRelatedContacts`|Boolean|Indicates whether to show related contacts (`true`) or not (`false`). This property applies only to the Account object.|Big, 68.0|68.0|
