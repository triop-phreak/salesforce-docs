---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bcd02d2c61425902dcd6a93f0e7d83c5296fc4d552253e2e692fb1509e1aebbb
title: Rate Plan Commission
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/responses/connect-responses-rate-plan-commission-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-rate-plan-commission-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca3274d5b064c4ad048394b8a910f3d909899451828c666520ecdd83f3bd8bb2
products:
  - Insurance
---

# Rate Plan Commission

Output representation details of the rate plan commission.

## JSON Example

This example shows a sample success response.


```nolang

 [
  {
    "id": "rpc111",
    "premiumPercent": null,
    "type": "GradedPercent",
    "amountStartRange": 0,
    "amountEndRange": 1000
  },
  {
    "id": "rpc112",
    "premiumPercent": null,
    "type": "GradedPercent",
    "amountStartRange": 1001,
    "amountEndRange": 10000
  },
]
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`amountEndRange`|Double|End range of amount for graded percent of premium.|Small, 63.0|63.0|
|`amountStartRange`|Double|Start range of amount for graded percent of premium.|Small, 63.0|63.0|
|`fee`|Double|Commission fee when flat fee or capitated fee is selected.|Small, 63.0|63.0|
|`feePercent`|Double|Percentage of fee earned as commission when flat percentage of fee is selected.|Small, 63.0|63.0|
|`id`|String|ID of the rate plan commission.|Small, 63.0|63.0|
|`numberEndRange`|Integer|End range of the grade volume, which represents the employee count.|Small, 63.0|63.0|
|`numberStartRange`|Integer|Start range of the grade volume, which represents the employee count.|Small, 63.0|63.0|
|`premiumPercent`|Double|Percentage of premium earned as commission when graded percent of premium or flat percent of premium is selected.|Small, 63.0|63.0|
|`type`|String|Type of commission structure. Valid values are:<ul><li>`Flat Percent of Premium`</li><li>`Flat Fee`</li><li>`Graded Percent of Premium`</li><li>`Graded Volume`</li><li>`Capitated Fee`</li><li>`Flat percent of Fee`</li></ul>|Small, 63.0|63.0|

