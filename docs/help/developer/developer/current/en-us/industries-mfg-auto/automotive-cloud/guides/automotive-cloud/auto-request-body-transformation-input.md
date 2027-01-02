---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b356936d8c9743735ad9a22ee459aff14236b4bbd625837da08fd82666ea280
title: Transformation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/auto-request-body-transformation-input.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/auto-request-body-transformation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72d61b1ccf794ff54284998fcf24b3e3444f6616a43a845431333e196d3c77e0
products:
  - Automotive
---

# Transformation Input

Input representation for converting an input object type to an output object type.

## JSON Example


```nolang
{
  “inputObjectIds”: [
    “0sTxx000000003FEAQ”,
    “0sTxx000000004rEAA”,
    “0sTxx0000000001EAA”,
    “0sTxx000000001dEAA”
  ],
  “inputObjectName”: “LeadLineItem”,
  “usageType”: “TransformationMapping”,
  “outputObjectName”: “OpportunityLineItem”,
  “outputObjectDefaultValues”: {
    “OpportunityLineItem” : {
      “OpportunityId”: "abcd1234",
      “CurrencyIsoCode”:“USD” // This is required in mutli currency enabled org.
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

