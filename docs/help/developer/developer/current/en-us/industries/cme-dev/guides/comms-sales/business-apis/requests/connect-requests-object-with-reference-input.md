---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e86d1d27e850bf5cb39f89778d274f4af89eef2e1774e7c03dd21343492cefc
title: Object with Reference Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/requests/connect-requests-object-with-reference-input.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-object-with-reference-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33cd616c588147872e1526fa07b2a10d13ae1f759f46b353aa701fe80259e2a3
products:
  - Industry Solutions
---

# Object with Reference Input

Input representation of a list of records to be inserted or updated. To update a record, specify the record ID.

## JSON Example


```nolang
{
  "referenceId": "refOrderItem0",
  "record": {
    "attributes": {
      "type": "OrderItem",
      "method": "POST"
    },
    "OrderId": "@{refOrder.id}",
    "OrderActionId": "@{refOrderAction.id}",
    "PricebookEntryId": "01uRM000000igZG",
    "Quantity": 2
  }
}
```

## JSON Example


```nolang
{
  "referenceId": "refOrderItem0",
  "record": {
    "attributes": {
      "type": "OrderItem",
      "method": "PATCH",
      "id": "402xx000003KY5vJGH"
    },
    "OrderId": "@{refOrder.id}",
    "OrderActionId": "@{refOrderAction.id}",
    "PricebookEntryId": "01uRM000000igZG",
    "Quantity": 2,
    "UnitPrice": 800
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`referenceId`|String|Reference ID that maps to the response and can be used as a reference in later subrecords. This property value starts with a letter or number only and can contain letters, numbers, and underscores. It's also case-sensitive when used for referencing.|Required|66.0|
|`records`|[Object Input Map](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-object-input-representation-map.md)|Details of a record to be ingested.|Required|66.0|

This is a sample request to create a sales transaction for an order line item.

This is a sample request to update an order line item.

