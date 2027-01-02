---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f90185ce5908a396b9d816526815eaa0df24b45465a846dccce27cfb2f042968
title: Manage Product Relationship Rules (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/resources/connect-resources-manage-product-relationship-rules.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-resources-manage-product-relationship-rules.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69f2ad57ad3599194c4ee6662262af6e1bc3822f5cd6d7169ce2909042e47c20
products:
  - Industry Solutions
---

# Manage Product Relationship Rules (POST)

Create, update, or delete Product Relationship Rule records in a single all-or-nothing request.

## Resource


```nolang
/connect/comms-sales/product-relationship-rule/actions/manage
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/68.0/connect/comms-sales/product-relationship-rule/actions/manage
```

Where, `YOUR_INSTANCE` is a variable.

## Available Version

68.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example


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

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`productRelationshipRuleManagePayload`|Object|Payload containing optional correlation ID and per-item operations.|Optional|68.0|

## Response Body for POST

[Manage Product Relationship Rules Response](https://developer.salesforce.com/docs/industries/cme-dev/responses/connect-responses-manage-product-relationship-rules-output.md)

