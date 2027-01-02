---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24b96671fdb5fc3590d9a51f72403c31a11d7dc50e1ac244c0cde111ebdf0876
title: Credit Invoice Line Tax Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-credit-invoice-line-tax-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-credit-invoice-line-tax-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31504e62f4a2320a33c99fe195a7484a3f8c8e3cefabac0ef2364d454bd4ff4c
products:
  - Revenue Cloud
---

# Credit Invoice Line Tax Input

Input representation of the details of the tax lines to be created manually for the invoice line.

## JSON Example


```nolang
      "taxes": [
        {
          "taxAmount": 15,
          "taxName": "abc",
          "taxCode": "taxCode",
          "taxRate": 7
        }
      ]
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`taxAmount`|Double|Amount of tax to be applied related to this invoice line.|Required|62.0|
|`taxCode`|String|Tax code to be applied related to this invoice line to create the tax line.|Optional|62.0|
|`taxName`|String|Name of tax to be applied related to this invoice line.|Optional|62.0|
|`taxRate`|Double|Tax rate used to create the tax line.|Optional|62.0|

