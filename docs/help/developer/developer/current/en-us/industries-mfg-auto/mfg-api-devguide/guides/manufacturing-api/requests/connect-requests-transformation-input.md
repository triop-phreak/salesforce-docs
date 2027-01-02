---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6124f577909366bec99d9be8cf67ba65bdc8cb1dd6f1deb6e5924623a7ee963b
title: Transformation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/requests/connect-requests-transformation-input.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-transformation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5586981916e687dd216b5edfb6917ef6b756d69d8d696c8beb52ff0ce84b7090
products:
  - Manufacturing
---

# Transformation Input

Input representation for converting an input object type to an output object type.

## JSON Example


```nolang
{
  "inputObjectIds": [
    "0sTxx000000003FEAQ",
    "0sTxx000000004rEAA",
    "0sTxx0000000001EAA",
    "0sTxx000000001dEAA"
  ],
  "inputObjectName": "MfgProgramCpntFrcstFact",
  "usageType": "TransformationMapping",
  "outputObjectName": "Opportunity",
  "outputObjectDefaultValues": {
    "Opportunity": {
      "Pricebook2Id": "PriceBookID",
      "StageName": "Prospecting",
      "Probability": "20",
      "Name": "SampleFactToOpp",
      "CloseDate" : "2022-12-31"
    },
    "OpportunityLineItem" : {
      "TotalPrice": 1234,
      "CurrencyIsoCode":"USD" // This is required in mutli currenct enabled org.
    },
    "OpportunityLineItemSchedule": {
      "Type": "Both" // It's based on the product schedule enabled on setup.
    }
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`inputObjectIds`|String[]|The list of record IDs for the input object type containing the mapping definition used to create the business transformation. The list of IDs must all be for the same object type.|Required|55.0|
|`inputObjectName`|String|The name of the input object containing the mapping definition used to create the business transformation. Possible values are:<ul><li>`MfgProgramCpntFrcstFact`</li><li>`ManufacturingProgram`</li><li>`MfgProgramCpntFrcstFact`</li><li>`Period`</li><li>`Quote`</li><li>`QuoteLineItem`</li></ul>|Required|55.0|
|`outputObjectDefaultValues`|Map\<String, String>>|The default values for the output object that are created from the input object IDs.|Optional|55.0|
|`outputObjectName`|String|The name of the output object that is created from the input object IDs.|Required|55.0|
|`usageType`|String|Usage type of the transformation. Possible values are:<ul><li>`ConvertToSalesAgreement`</li><li>`CLMFieldMapping`</li><li>`EligibleProgramRebateType`</li><li>`MapJournalToMemberAggregate`</li><li>`TransformationMapping`</li></ul>|Required|55.0|

