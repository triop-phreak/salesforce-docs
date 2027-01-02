---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b24fbe8e8d731d072aa3660d4e5b75d501554f5f8a60d1a8c7e7c44f0d4e3f4
title: Events Detail Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/requests/connect-requests-events-detail-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-events-detail-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51c5d8e828c252f8c2eb25a6838f357c09ceee8de2bf3f5b9023d89165e32085
products:
  - Marketing
---

# Events Detail Input

Input representation details of the customer event that is eligible for the promotion.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`event`|String|Customer event eligible for the promotion. Possible values are `CustomerBirthday`, `MemberAnniversary`, or `MemberBirthday` `MemberAnniversary` and `MemberBirthday` are valid only for the loyalty program-related promotions.|Optional|60.0|
|`eventPeriod​Unit`|String|Period for which the promotion is eligible. Possible values are `Date`, `Week`, or `Month`.|Optional|60.0|

