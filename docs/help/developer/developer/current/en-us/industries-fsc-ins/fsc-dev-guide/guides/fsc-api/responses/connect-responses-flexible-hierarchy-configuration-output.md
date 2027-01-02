---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22599565c1b53f9d086cf0b30e9ec477d53b46600eb8a2f45054803c0c3f30a5
title: Flexible Hierarchy Configuration Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-configuration-output.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-configuration-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9467e1555dcfeba1734308a7a50a7b558a5fbb1ce77f338262827cb47b9b91ce
products:
  - Financial Services
---

# Flexible Hierarchy Configuration Details

Output representation of a flexible hierarchy configuration, including entity display fields, allowed relationships, and rollup definitions.

## JSON Example




```nolang
{
  "id": "06Jxx0000004C92EAE",
  "name": "Global Account Hierarchy",
  "viewerContext": "graph",
  "entityDisplayFields": [
    {
      "entityName": "Account",
      "fieldsToDisplay": [
        "Name",
        "BillingCity"
      ],
      "showRelatedContacts": false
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
      "metricName": "Credit",
      "metricDescription": "",
      "nodeMeasureType": "Credit",
      "isPrimaryMetric": true
    }
  ],
  "isActive": true,
  "isRuleBased": false,
  "displayOrder": []
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`displayOrder`|String[]|Order in which roles, metrics, and object fields are displayed in the UI, as configured in the flexible hierarchy settings of the org. This list is empty if no order is configured.|Big, 68.0|68.0|
|`entityDisplayFields`|[Flexible Hierarchy Configuration Fields to Display Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-configuration-fields-to-display.md)[]|Entities and the fields to display for each entity.|Big, 68.0|68.0|
|`id`|String|ID of the relationship graph definition that's linked to the flexible hierarchy.|Big, 68.0|68.0|
|`isActive`|Boolean|Indicates whether the flexible hierarchy is active (`true`) or not (`false`).|Big, 68.0|68.0|
|`isRuleBased`|Boolean|Indicates whether the flexible hierarchy is rule-based (`true`) or not (`false`). A flexible hierarchy is rule-based when its relationship graph definition declares rules with a root node.|Big, 68.0|68.0|
|`name`|String|Display name of the relationship graph definition that's linked to the flexible hierarchy. This value can be null.|Big, 68.0|68.0|
|`relationshipList`|[Flexible Hierarchy Configuration Relationship Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-configuration-relationship.md)[]|Allowed parent-child relationships between entities in the configuration.|Big, 68.0|68.0|
|`summaryRollupList`|[Flexible Hierarchy Configuration Summary Rollup Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-configuration-summary-rollup.md)[]|Summary rollups that are configured for the flexible hierarchy.|Big, 68.0|68.0|
|`viewerContext`|String|Viewer context from which the API is called, such as `graph` or `grid`.|Big, 68.0|68.0|
