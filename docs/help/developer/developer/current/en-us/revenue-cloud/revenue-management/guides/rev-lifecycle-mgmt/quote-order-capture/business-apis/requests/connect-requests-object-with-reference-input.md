---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89a88bf914beb7707beec7a79ccafe96a1bd25e582b2a8ae86ac950038373b6b
title: Object with Reference Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/requests/connect-requests-object-with-reference-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-object-with-reference-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 797cbae8639d96153d2e8fc041582337003f754fa0cc1b19fea95d3832b9a405
products:
  - Revenue Cloud
---

# Object with Reference Input

Input representation of a list of records to be inserted or updated. To update a record, specify the record ID.

This is a sample request to create a sales transaction for an order line item.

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

This is a sample request to update an order line item.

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
|`referenceId`|String|Reference ID that maps to the response and can be used as a reference in later subrecords. This property value starts with a letter or number only and can contain letters, numbers, and underscores. It's also case-sensitive when used for referencing.|Required|60.0|
|`records`|[Object Input Map](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-object-input-representation-map.md)|Details of a record to be ingested.|Required|60.0|

