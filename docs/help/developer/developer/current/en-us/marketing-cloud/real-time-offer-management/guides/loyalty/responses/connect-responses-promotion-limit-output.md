---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9b583957ca488316c37bc3e938d019ff1023e568b1015281530f1a7aa6bdc3a
title: Promotion Limit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/connect-responses-promotion-limit-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-promotion-limit-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 989fd73d639a024eccbdf98c74eaa446b4ccfb47e5d4d25858f5cb0f8d9c04f5
products:
  - Marketing
---

# Promotion Limit

Output representation of promotion limits.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`liabilityLimit`|Double|Maximum financial liability the promotion can incur.|Small, 60.0|60.0|
|`liabilityPer​CustomerLimit`|Double|Maximum financial liability the promotion can incur for a customer.|Small, 60.0|60.0|
|`loyaltyProgram​Currency`|String|Active loyalty program currency associated with the loyalty points.|Small, 60.0|60.0|
|`perCartLimit`|Integer|Maximum number of carts that the promotion can be applied for.|Small, 60.0|60.0|
|`perLine​ItemLimit`|Integer|Maximum number of cart items that the promotion can be applied for.|Small, 60.0|60.0|
|`pointsLimit`|Double|Maximum number of points the promotion can credit.|Small, 60.0|60.0|
|`pointsPer​CustomerLimit`|Integer|Maximum number of points the promotion can credit to a customer.|Small, 60.0|60.0|
|`usePer​CustomerLimit`|Integer|Maximum number of times the promotion can be applied for a customer.|Small, 60.0|60.0|
|`vouchersLimit`|Integer|Maximum number of vouchers the promotion can issue.|Small, 60.0|60.0|
|`vouchersPer​CustomerLimit`|Integer|Maximum number of vouchers the promotion can issue to a customer.|Small, 60.0|60.0|

