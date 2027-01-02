---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7427f0757eb117d1f9e8869caf68fbb28555555f1b79ff068d2834037854bae5
title: Commission Processing Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/responses/connect-responses-insurance-commission-processing-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-commission-processing-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4827fc35c4f542ded222d783e4b9b51e9999bb14ebefdf1a866e27ad11e9c161
products:
  - Insurance
---

# Commission Processing Details

Output representation details of the commission processing.

## JSON Example

This example shows a sample success response.


```nolang
{
    "status": "Success",
    "message": "The processing has started for the commission statement CS-00000001."
}
```

This example shows a sample error response.


```nolang
{
    "status": "Fail",
    "message": "Processing failed for the commission statement The processing has started for the commission statement CS-00000001 ."
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`message`|String|Status message of the API execution.|Small, 63.0|63.0|
|`status`|String|Status of the API execution. Valid values are:<ul><li>`Success`</li><li>`Fail`</li></ul>|Small, 63.0|63.0|

