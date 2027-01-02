---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3526cb676277a53464ac6f783b5207ab0898210d7d9f207240bac26e7bc3d3b
title: Manage Product Relationship Rules Request Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/requests/connect-requests-manage-product-relationship-rules-request-input.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-manage-product-relationship-rules-request-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf8e19315e3f444f65e14c2e34cfa62213f0be1e746893acee9c6b872a9557a2
products:
  - Industry Solutions
---

# Manage Product Relationship Rules Request Input

Provide manage payload details for create, update, or delete operations on product relationship rules.

## JSON Example


```nolang
{
  "productRelationshipRuleManagePayload": {
    "correlationId": "8f20aa71-5db2-4fdf-b068-b500b9fb7f66",
    "items": [
      {
        "method": "CREATE",
        "payload": {
          "ruleName": "PrimaryRequiresDevice",
          "ruleDisplayName": "Primary Requires Device",
          "sourceProductId": "01txx0000000AbcAAE",
          "relatedProductId": "01txx0000000DefAAE",
          "forwardMinCardinality": 1,
          "forwardMaxCardinality": 2
        }
      }
    ]
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`productRelationshipRuleManagePayload`|Object|Payload containing optional correlation ID and per-item operations.|Optional|68.0|

