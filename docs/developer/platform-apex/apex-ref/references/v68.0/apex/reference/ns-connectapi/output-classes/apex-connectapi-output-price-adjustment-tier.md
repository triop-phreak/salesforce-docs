---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7cfd2a57a74f0ac0a43707d8c92d9242b86329b7ae67d3f33f344d2245ac920
title: ConnectApi.PriceAdjustmentTier
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-price-adjustment-tier.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-price-adjustment-tier.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80f86066602b819ffdca639b24b001fbf0641e2145cb7b34c380c5ce6909d94d
products:
  - Salesforce Platform
---

# ConnectApi.PriceAdjustmentTier

Price adjustment tier.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`adjustmentType`|[`ConnectApi.​PriceAdjustment​TierType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapipriceadjustmenttiertype)|Type of price adjustment for the tier. Values are:<ul><li>`AmountBasedAdjustment`—Price is adjusted by a specified amount.</li><li>`PercentageBasedAdjustment`—Price is adjusted by a specified percentage.</li></ul>|49.0|
|`adjustmentValue`|String|Adjustment value of the tier.|49.0|
|`id`|String|ID of the price adjustment tier.|49.0|
|`lowerBound`|String|Lower limit of the tier.|49.0|
|`tierUnitPrice`|String|Unit price of the tier.|49.0|
|`upperBound`|String|Upper limit of the tier.|49.0|

**See Also**  


-   [ConnectApi.PriceAdjustmentSchedule](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-price-adjustment-schedule.md)

