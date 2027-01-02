---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdb293bf57760255dda9c2068a299b5b71913e2069abc7a703fb4c3ed37158c6
title: Transformations (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/resources/connect-resources-transformations.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-resources-transformations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f53fc5995d265fa77797c98e88efa41ffb5ec2dbb63a07a69d86573ae954d0fb
products:
  - Manufacturing
---

# Transformations (POST)

Perform the business transformation of program component forecast data (source object) to opportunities (target object). The following are some of the transformation scenarios: `MfgProgramCpntFrcstFact` to `Opportunity`, `ManufacturingProgram` to `Opportunity`, `MfgProgramCpntFrcstFact` to `OpportunityLineItem`, and `Period` to `OpportunityLineItemSchedule`.

## Resource


```nolang
/connect/manufacturing/transformations
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/vXX.X/connect​/manufacturing/transformations
```

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### JSON Example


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

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`inputObjectIds`|String[]|The list of record IDs for the input object type containing the mapping definition used to create the business transformation. The list of IDs must all be for the same object type.|Required|55.0|
|`inputObjectName`|String|The name of the input object containing the mapping definition used to create the business transformation. Possible values are:<ul><li>`MfgProgramCpntFrcstFact`</li><li>`ManufacturingProgram`</li><li>`MfgProgramCpntFrcstFact`</li><li>`Period`</li><li>`Quote`</li><li>`QuoteLineItem`</li></ul>|Required|55.0|
|`outputObjectDefaultValues`|Map\<String, String>>|The default values for the output object that are created from the input object IDs.|Optional|55.0|
|`outputObjectName`|String|The name of the output object that is created from the input object IDs.|Required|55.0|
|`usageType`|String|Usage type of the transformation. Possible values are:<ul><li>`ConvertToSalesAgreement`</li><li>`CLMFieldMapping`</li><li>`EligibleProgramRebateType`</li><li>`MapJournalToMemberAggregate`</li><li>`TransformationMapping`</li></ul>|Required|55.0|

## Response Body for POST

[Transformation Output](https://developer.salesforce.com/docs/industries/mfg-api-devguide/responses/connect-responses-transformation.md)

