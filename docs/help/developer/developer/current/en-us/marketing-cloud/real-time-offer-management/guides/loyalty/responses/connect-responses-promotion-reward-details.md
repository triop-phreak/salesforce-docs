---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: acb1d283a711b2f0d25d8b758adccf21cc45463d0bbae33b068d82b153c4cdea
title: Promotion Reward Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/connect-responses-promotion-reward-details.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-promotion-reward-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e64ee904bac9f750955edc208372a0bbf402c26e84bec52c5d8bc2f03f309e35
products:
  - Marketing
---

# Promotion Reward Details

Output representation of the details of the reward offered by an eligible promotion rule.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`rewardDetails`|Map\<String, Object>|Details of the reward offered by the promotion rule.|Small, 60.0|60.0|
|`rewardType`|String|Type of the reward offered by the promotion rule.|Small, 60.0|60.0|

Possible values are:

-   `AssignBadge`—Assigns a badge to the loyalty program member.
-   `AssignGame`—Enrolls the customer in a game, playing which the customer can win rewards.
-   `CreditFixedPoints`—Credits a fixed number of loyalty points to the loyalty program member.
-   `CreditMultiplierPoints`—Credits loyalty points that are based on the multiplier and transaction journal fields to the loyalty program member.
-   `GiveFreeProduct`—provides the customer a free product on the cart or cart items.
-   `IssueVoucher`—Issues a voucher to the customer.
-   `ProvideDiscount`—Provides the customer a discount on the cart or cart items.

