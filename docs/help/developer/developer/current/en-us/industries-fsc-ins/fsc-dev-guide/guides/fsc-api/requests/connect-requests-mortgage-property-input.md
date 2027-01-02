---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b150be5ef7d4704cd187462300370a932fec6804a5ed3044aac337f141018edd
title: Property Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-mortgage-property-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-mortgage-property-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9df7bfc36d7bdf2a16f9f0891cde42bf0a854a974abd01141eba61c0f18bb93b
products:
  - Financial Services
---

# Property Input

Represents details of the property the loan application finances.

## Root XML tag

`<properties>`

## JSON Example


```nolang
{
  "properties": [
    {
      "esMonthlyRentalIncome": 400506,
      "esNetMonthlyRentalIncome": 304056,
      "extendedFields": [],
      "externalId": "a57f5b81-477b-41a3-a647-5852562913e5",
      "isManufacturedHome": true,
      "isMixedUseProperty": true,
      "loanPurposeType": "Purchase",
      "name": "Prop1",
      "propertyUseType": "Primary Residence",
      "propertyValue": 50500555,
      "requestedLoanAmount": 5005000,
      "unitsFinancedCount": 5
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`esMonthlyRentalIncome`|Double|Estimated gross monthly rental income per unit if application property is a two to four unit primary residence or investment property.|Optional|48.0|
|`esNetMonthlyRentalIncome`|Double|Estimated net monthly rental income per unit if application property is a two-to-four unit primary residence or investment property.|Optional|48.0|
|`extendedFields`|[Extended Fields Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-extended-fields-input.md)[]|Custom fields related to the property.|Optional|48.0|
|`externalId`|String|Identifier assigned to imported property data by external data source (if applicable).|Optional|48.0|
|`id`|String|ID of the property.|Optional|48.0|
|`isManufacturedHome`|Boolean|Indicates whether application property is a manufactured home.|Optional|48.0|
|`isMixedUseProperty`|Boolean|Indicates whether application property includes commercial space set aside for business use.|Optional|48.0|
|`loanPurposeType`|String|What the borrower will use the loan for.|Optional|48.0|
|`name`|String|Name of loan application property.|Optional|48.0|
|`propertyAddress`|[Address Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-address-input.md)[]|Physical address of the property to be financed.|Optional|48.0|
|`propertyUseType`|String|Borrower's stated use for the property.|Optional|48.0|
|`propertyValue`|Double|Estimated present market value of the application property.|Optional|48.0|
|`requestedLoanAmount`|Double|Total loan amount the borrower is applying for.|Optional|48.0|
|`unitsFinancedCount`|Integer|Number of units being financed at this address.|Optional|48.0|

