---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90ae90fb0429dc00ac9056b1156e243955ba4eaf7f58e0993d67a71129e30025
title: Borrower Income Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-borrower-income-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-borrower-income-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22cca405b22c9c6cb47ec780bff60b286b2d6b7c7cd613ad07de81caf1e3832e
products:
  - Financial Services
---

# Borrower Income Input

Input representation for Borrower income

## Root XML tag

`<incomes>`

## JSON Example


```nolang
{
  "incomes": [
    {
      "extendedFields": [],
      "externalId": "b19d9372-df99-4eec-9de0-ad785503992d",
      "incomeSourceType": "Capital Gains",
      "monthlyIncomeAmount": 100,
      "name": "Income1"
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`extendedFields`|[Extended Fields Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-extended-fields-input.md)[]|Custom fields related to the borrower’s income.|Optional|48.0|
|`externalId`|String|Identifier assigned to imported income data by external data source (if applicable).|Optional|48.0|
|`id`|String|ID of the borrower’s income.|Optional|48.0|
|`incomeSourceType`|String|Source of borrower's monthly non-employment income.|Optional|48.0|
|`monthlyIncomeAmount`|Double|Amount of borrower's monthly non-employment income from this source.|Optional|48.0|
|`name`|String|Name of the other monthly income.|Optional|48.0|

