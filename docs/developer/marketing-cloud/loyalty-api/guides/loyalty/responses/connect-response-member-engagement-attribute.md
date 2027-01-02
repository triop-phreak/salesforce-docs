---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aecc1c5fc6193fc4eee9156ef6e0d3c42926d1e528a512b8157d977159898d12
title: Member Engagement Attribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-response-member-engagement-attribute.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-response-member-engagement-attribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4f915b1e0519fa0f96d1d4742f5863d14d6b3ce28c937fd0ac04710ed433c9d
products:
  - Loyalty Management
---

# Member Engagement Attribute

Ouput representation of Member Engagement Attribute.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`name`|String|The name of the engagement attribute.|Small, 62.0|62.0|
|`description`|String|The description of the engagement attribute.|Small, 62.0|62.0|
|`startDate`|DateTime|The date from when the engagement attribute is tracked for members.|Small, 62.0|62.0|
|`endDate`|DateTime|The date until which the engagement attribute is tracked for members.|Small, 62.0|62.0|
|`currentValue`|Integer|The current value of the engagement attribute.|Small, 62.0|62.0|
|`targetValue`|Integer|The value that members have to achieve to complete the engagement attribute’s target.|Small, 62.0|62.0|
|`attributeStatus`|String|The status of the engagement attribute.|Small, 62.0|62.0|
|`defaultValue`|Integer|The default value of the engagement attribute.|Small, 62.0|62.0|
|`pointsRewards`|List|Indicates the rewards in the form of points or currencies.|Small, 62.0|62.0|
|`currencyId`|String|The ID of the currency.|Small, 62.0|62.0|
|`currencyName`|String|The name of the currency.|Small, 62.0|62.0|
|`points`|Integer|Number of points to give as a reward.|Small, 62.0|62.0|
|`voucherRewards`|List|Indicates the rewards in the form of vouchers.|Small, 62.0|62.0|
|`voucherDefinitionId`|String|The ID of the voucher definition.|Small, 62.0|62.0|
|`voucherName`|String|The name of the voucher.|Small, 62.0|62.0|
|`BadgeRewards`|List|Indicates the rewards in the form of badges.|Small, 62.0|62.0|
|`badgeId`|String|The ID of the badge.|Small, 62.0|62.0|
|`badgeName`|String|The name of the badge.|Small, 62.0|62.0|

