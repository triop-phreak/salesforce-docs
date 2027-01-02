---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a35e23fc2a80ab3bb0a8660a44c09d677082c52f551c3c1406e8cfb93eb0a9f
title: Events Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/connect-responses-events-detail-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-events-detail-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1efbadbf9ba0fc7f0a6618c806dd024c84e3b56a943a73204684bae24c65675
products:
  - Marketing
---

# Events Detail

Output representation of the customer event eligible for a promotion.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`event`|String []|Customer event eligible for the promotion. Possible values are `CustomerBirthday`, `MemberAnniversary`, or `MemberBirthday`.|Small, 60.0|60.0|
|`eventPeriodUnit`|String []|Period the promotion is eligible for. Possible values `Date`, `Week`, or `Month`.|Small, 60.0|60.0|

