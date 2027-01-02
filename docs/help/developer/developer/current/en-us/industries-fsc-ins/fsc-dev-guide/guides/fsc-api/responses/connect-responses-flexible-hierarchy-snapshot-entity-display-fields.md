---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2016af17143582cb0ab1cc371886c1ef03dc16da36f1f9400f2b26ebe888a8e
title: Flexible Hierarchy Snapshot Entity Display Fields Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-snapshot-entity-display-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-snapshot-entity-display-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1aa2a81557b079cd255ff0097c90f7df2931f52c6bea1aa5965979329e3a1701
products:
  - Financial Services
---

# Flexible Hierarchy Snapshot Entity Display Fields Details

Per-entity fields to display in graph and grid views, as frozen in a snapshot.

## JSON Example


```nolang
{
  "entityName": "Account",
  "entityLabel": "Account",
  "graphViewFields": [
    "Name",
    "BillingCity"
  ],
  "gridViewFields": [
    "Name",
    "BillingCity",
    "AnnualRevenue"
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`entityLabel`|String|Display label of the entity.|Big, 68.0|68.0|
|`entityName`|String|API name of the entity.|Big, 68.0|68.0|
|`graphViewFields`|String[]|Fields to display in graph view.|Big, 68.0|68.0|
|`gridViewFields`|String[]|Fields to display in grid view.|Big, 68.0|68.0|
|`showRelatedContacts`|Boolean|Indicates whether this entity's nodes offer the Key Contacts tab in the node-details panel (`true`) or not (`false`).|Big, 68.0|68.0|

