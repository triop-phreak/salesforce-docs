---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6ea7f100f04ee32c91762afc3427f4b8f8adde932ec296e790fc7e4b2a55daa
title: Insurance Create Quote From Contract Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-create-quote-from-contract-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-create-quote-from-contract-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2975a474696a2339b102f3923fe589e1cbff3f4661b9de546a599e00da216a3e
products:
  - Insurance
---

# Insurance Create Quote From Contract Input

Input representation of the details to create a quote from an existing group benefits contract.

## JSON Example


```nolang
{
  "quoteName": "QuoteFromContract1",
  "eventEffectiveFromDate": "2027-03-20",
  "groupCensusId": "0rfxx000000000BAAQ",
  "transactionType": "GroupInsuranceTransactionType",
  "insuranceQuoteType": "GroupEndorsement",
  "configOptions": {
    "executeConfigurationRules": false,
    "executeQualificationRules": false
  },
  "additionalFields": {
    "insuranceQuoteItemList": [
      {
        "entity": "Quote",
        "fields": {
          "data": [
            {
              "key": "StandardAmount",
              "value": 80
            }
          ]
        }
      },
      {
        "entity": "QuoteLineItem",
        "productPath": "medBasic",
        "fields": {
          "data": [
            {
              "key": "UnitPrice",
              "value": 900
            }
          ]
        }
      },
      {
        "entity": "QuoteLineItem2",
        "productPath": "medBasic/pcw1",
        "fields": {
          "data": [
            {
              "key": "PlanAllocationType__std",
              "value": "STANDARD"
            }
          ]
        }
      }
    ]
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additionalFields`|[Insurance Quote Item Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-quote-item.md)[]|List of additional entity field values to apply when creating the quote.|Optional|68.0|
|`censusRatingType`|String|Rating type to use for the census when calculating the quote, such as Summary or Member.|Optional|68.0|
|`configOptions`|[Insurance Quote Configuration Options Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-ins-gb-quote-config-options.md)|Configuration options that control whether configuration and qualification rules run during quote creation.|Optional|68.0|
|`eventEffectiveFromDate`|String|Date that the quote is effective from.|Required|68.0|
|`eventEffectiveToDate`|String|Expiration date of the quote.|Required|68.0|
|`groupCensusId`|String|ID of the group census that the quote is created for.|Required|68.0|
|`insuranceQuoteType`|String|Type of insurance quote to be created from the contract.|Required|68.0|
|`quoteName`|String|Name of the quote.|Optional|68.0|
|`ratingDate`|String|Date on which the rating of the quote is calculated.|Optional|68.0|
|`transactionType`|String|Type of insurance transaction, such as endorsement or renewal.|Required|68.0|

