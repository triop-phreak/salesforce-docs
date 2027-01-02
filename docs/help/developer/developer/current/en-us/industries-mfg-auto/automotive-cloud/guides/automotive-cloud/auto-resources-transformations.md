---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38ca2c12987f89f7712ace344fb85076e252591f3a77683831073a1f2cbb3070
title: Transformations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/auto-resources-transformations.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/auto-resources-transformations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22f3506871fd2fbd9d01da8d0daf7f633332ab0d30ebe3c9a012fd73d3826ea0
products:
  - Automotive
---

# Transformations

Perform the business transformation of lead line item or lead preferred seller data (source object) to opportunities line item or opportunity preferred seller data (target object). The following are some of the transformation scenarios: `LeadLineItem` to `OpportunityLineItem`, and `LeadPreferredSeller` to `OpportunityPreferredSeller`.

## Resource


```nolang
/connect/manufacturing/transformations
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/vXX.X/connect​/manufacturing/transformations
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
      “CurrencyIsoCode”:“USD” // This is required in multi currency enabled org.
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

[Transformation Output](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/auto-response-body-transformation-output.md)

