---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c252a8c8330ba49187664efeaee82f30d77e04e79dd6c7dc5ed556bf9c3b26f9
title: Flexible Hierarchy Snapshot Hierarchy Configuration Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-snapshot-hierarchy-configuration.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-snapshot-hierarchy-configuration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efbf81c9f2213d9fd65b6171a65d775698b8c9423ad1b943ceb13f9d549218e0
products:
  - Financial Services
---

# Flexible Hierarchy Snapshot Hierarchy Configuration Details

Details of the hierarchy configuration captured in a snapshot, including entity display fields, allowed relationships, and rollup definitions.

## JSON Example


```nolang
{
  "id": "0RGDxx0000004GD1EAM",
  "relationshipGraphDefinitionVersion": "1",
  "entityDisplayFields": [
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
  ],
  "relationshipList": [
    {
      "parentNodeEntityApiName": "Account",
      "childNodeEntityApiName": "Account"
    }
  ],
  "summaryRollupList": [
    {
      "metricName": "Revenue",
      "metricDescription": "Rolled-up annual revenue",
      "nodeMeasureType": "Currency",
      "isPrimaryMetric": true
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`entityDisplayFields`|[Flexible Hierarchy Snapshot Entity Display Fields Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-snapshot-entity-display-fields.md)[]|Per-entity display configuration.|Big, 68.0|68.0|
|`id`|String|ID of the relationship graph definition.|Big, 68.0|68.0|
|`relationshipGraphDefinitionVersion`|String|Version of the rule set at capture time.|Big, 68.0|68.0|
|`relationshipList`|[Flexible Hierarchy Configuration Relationship Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-configuration-relationship.md)[]|Allowed parent-child relationships.|Big, 68.0|68.0|
|`summaryRollupList`|[Flexible Hierarchy Configuration Summary Rollup Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-configuration-summary-rollup.md)[]|Rollup definitions.|Big, 68.0|68.0|

