---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ae5f907f52f47093e49e5036448dde6ed3d3b82c8b2bbb548959066498c59e8
title: Borrower Address Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-borrower-address-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-borrower-address-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9aa5e7f6c406b76900abcfa08c407138ac3a106f893e01d887778ff38b11a4cd
products:
  - Financial Services
---

# Borrower Address Input

Input representation for Borrower addresses.

## Root XML tag

`<addresses>`

## JSON Example


```nolang
{
  "addresses": [
    {
      "addressOwnership": "Own",
      "extendedFields": [],
      "externalId": "e8d51e2a-7d97-4da0-8356-ca86995d3d39",
      "monthlyRentPayment": 2300,
      "name": "Addr1",
      "residenceAdditionalMonthCount": 23,
      "residenceAddress": {
        "city": "San Francisco",
        "country": "United States",
        "postalCode": "94105",
        "state": "CA",
        "street": "50 Fremont Street"
      },
      "residenceYearCount": 3,
      "residencyType": "Former Residence"
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`addressOwnership`|String|Identifies borrower's status at residence.|Optional|48.0|
|`extendedFields`|[Extended Fields Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-extended-fields-input.md)[]|Custom fields related to the borrower’s address.|Optional|48.0|
|`externalId`|String|Identifier assigned to imported borrower’s address data by external data source. (if applicable)|Optional|48.0|
|`id`|String|ID of the borrower’s address|Optional|48.0|
|`monthlyRentPayment`|Double|Borrower's monthly rent payment (if applicable).|Optional|48.0|
|`name`|String|Name of the borrower’s address.|Optional|48.0|
|`residenceAdditionalMonthCount`|Integer|Additional months borrower lived at this residence.|Optional|48.0|
|`residenceAddress`|[Address Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-address-input.md)[]|Residence's physical address.|Optional|48.0|
|`residenceYearCount`|Integer|Years borrower lived at this residence.|Optional|48.0|
|`residencyType`|String|Identifies borrower's current residency status.|Optional|48.0|

