---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04eaef7bbf80120c4fc255ac9e44bcc27a757f94b2c73987dfcc64767f4371d5
title: Borrower Declaration Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-borrower-declaration-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-borrower-declaration-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec1ac4ea79c9e6f2465668264b5d416582590e26731bf0b4eec6a90702c39bc9
products:
  - Financial Services
---

# Borrower Declaration Input

Input representation for Borrower declarations

## Root XML tag

`<declarations>`

## JSON Example


```nolang
{
  "declarations": [
    {
      "bankruptcyType": "Chapter 11",
      "borrowedAmount": 20000,
      "extendedFields": [],
      "externalId": "be71c372-8290-44dc-bb73-6f6d1ce7e9a9",
      "hasBorrowedMoney": true,
      "hasCoSignerUndisclosedDebt": true,
      "hasDeclaredBankruptcy": true,
      "hasDeedSurrender": true,
      "hasOutstandingJudgement": true,
      "hasOwnershipInterest": true,
      "hasPastShortSale": true,
      "hasPropertyForeclosed": true,
      "hasUndisclosedAddCreditApp": true,
      "hasUndisclosedOtherPropLoan": true,
      "isPartyToLawsuit": true,
      "isPresentlyDelinquent": true,
      "isPrimaryResidence": true,
      "isRelatedToSeller": true,
      "name": "Decl1",
      "priorPropertyTitleType": "Yourself",
      "priorPropertyUsageType": "Secondary Residence"
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`bankruptcyType`|String|Bankruptcy type or types (if applicable).|Optional|48.0|
|`borrowedAmount`|Double|Amount of money borrowed for loan application transaction.|Optional|48.0|
|`extendedFields`|[Extended Fields Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-extended-fields-input.md)[]|Custom fields related to the declaration.|Optional|48.0|
|`externalId`|String|Identifier assigned to imported financial data by external data source (if applicable).|Optional|48.0|
|`hasBorrowedMoney`|Boolean|Indicates whether borrower is borrowing money for loan application transaction.|Optional|48.0|
|`hasCoSignerUndisclosedDebt`|Boolean|Indicates whether borrower is co-signer or guarantor on debt or loan that's not disclosed on loan application.|Optional|48.0|
|`hasDeclaredBankruptcy`|Boolean|Indicates whether borrower declared bankruptcy within the past seven years.|Optional|48.0|
|`hasDeedSurrender`|Boolean|Indicates whether borrower conveyed title to a property in lieu of foreclosure in past seven years.|Optional|48.0|
|`hasOutstandingJudgement`|Boolean|Indicates whether there are one or more outstanding judgments against the borrower.|Optional|48.0|
|`hasOwnershipInterest`|Boolean|Indicates whether borrower had ownership interest in a property in the last three years.|Optional|48.0|
|`hasPastShortSale`|Boolean|Indicates whether borrower sold a property to a third party where lender agreed to accept amount less than total outstanding mortgage balance due within past seven years.|Optional|48.0|
|`hasPropertyForeclosed`|Boolean|Indicates whether borrower had property foreclosed upon in last seven years.|Optional|48.0|
|`hasUndisclosedAddCreditApp`|Boolean|Indicates whether, on or before closing, borrower applied for new undisclosed credit like a credit card or installment loan.|Optional|48.0|
|`hasUndisclosedOtherPropLoan`|Boolean|Indicates whether, on or before closing, borrower applied for an undisclosed mortgage loan on a property other than the application property.|Optional|48.0|
|`id`|String|ID of the borrower declaration.|Optional|48.0|
|`isPartyToLawsuit`|Boolean|Indicates whether borrower is party to lawsuit with potential personal financial liability.|Optional|48.0|
|`isPresentlyDelinquent`|Boolean|Indicates whether borrower is currently delinquent or in default on any federal debt or other loan, mortgage, financial obligation, bond, or loan guarantee.|Optional|48.0|
|`isPrimaryResidence`|Boolean|Indicates whether property to be borrower's primary residence.|Optional|48.0|
|`isRelatedToSeller`|Boolean|Indicates whether borrower has family or business relationship with seller of property (for purchase transaction).|Optional|48.0|
|`isSubjectToPriorityLien`|Boolean|Indicates whether application property is to have a priority clean energy lien like Property Assessed Clean Energy Program financing that takes priority over the first mortgage lien.|Optional|48.0|
|`name`|String|Name of the declaration.|Optional|48.0|
|`priorPropertyTitleType`|String|Identifies how borrower held title in the ownership interest property.|Optional|48.0|
|`priorPropertyUsageType`|String|Identifies type of property borrower held ownership interest in.|Optional|48.0|

