---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30a3baf9f9599a37029284477ff2a7eea64593eabcd16f914af026455f316f55
title: Line Item Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-line-item-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-line-item-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67b14b0c03b29e007b9a5944a14d0de773bf0a437f2f307b1cc42e03a90a8096
products:
  - Revenue Cloud
---

# Line Item Input

Input representation of the details of the line item for tax calculation.

## JSON Example


```nolang
{
  "lineItems": [
    {
      "quantity": 1,
      "amount": 100,
      "taxCode": "TX0001",
      "productCode": "Y0001",
      "productSKU": "PRES-RX-12896745",
      "description": "New Product",
      "effectiveDate": "2022-03-09T10:30:41.000Z",
      "lineNumber": "5TVxx0000004C92GAE",
      "addresses": {
        "shipFrom": {
          "street": "123 Alaskan Way",
          "city": "Seattle",
          "state": "WA",
          "country": "US",
          "postalCode": "98101",
          "latitude": 45.12,
          "longitude": 45.12
        },
        "shipTo": {
          "street": "123 Auburn Blvd",
          "city": "Sacramento",
          "state": "CA",
          "country": "US",
          "postalCode": "95841",
          "latitude": 45.12,
          "longitude": 45.12
        },
        "soldTo": {
          "street": "123 Auburn Blvd",
          "city": "Sacramento",
          "state": "CA",
          "country": "US",
          "postalCode": "95841",
          "latitude": 45.12,
          "longitude": 45.12
        },
        "billTo": {
          "street": "123 Auburn Blvd",
          "city": "Sacramento",
          "state": "CA",
          "country": "US",
          "postalCode": "95841",
          "latitude": 45.12,
          "longitude": 45.12
        }
      }
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`addresses`|[Addresses Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-addresses-input.md)|Address types that specify different locations associated with the transaction of the line item.|Optional|62.0|
|`amount`|Double|Total amount for the line item.|Required|62.0|
|`description`|String|Description of the line item.|Optional|62.0|
|`effectiveDate`|String|Date that tax rules are applicable from. This property value overrides the global effective date.|Optional|62.0|
|`legalEntity`|String|Legal entity that's related to the tax treatment.|Optional|63.0|
|`lineNumber`|String|Unique identifier for the line item.|Required|62.0|
|`productCode`|String|Product code of the line item according to the tax treatment rules of the tax engine.|Optional|62.0|
|`productId`|String|ID of the product.|Optional|63.0|
|`productSKU`|String|Unique identifier of a product that can be used to identify products that are exempted from tax.|Optional|64.0|
|`quantity`|Double|Quantity of the line item.|Required|62.0|
|`taxCode`|String|Tax code of the line item according to the tax treatment rules of the tax engine.|Optional|62.0|
|`unitPrice`|Double|Unit price of the product.|Optional|63.0|

