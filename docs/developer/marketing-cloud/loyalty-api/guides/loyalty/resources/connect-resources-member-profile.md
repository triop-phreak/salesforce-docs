---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b79d18ae90dd7eb9d06dd76ea8c6538f07f15007ef11ffd95e55b350913e1ca
title: Member Profile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/resources/connect-resources-member-profile.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-member-profile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c817ec5bc125ad3a4cccd67336a717a2a645a79a7ed31c49029b85118cfd904a
products:
  - Loyalty Management
---

# Member Profile

Get the details of a loyalty program member.

**note:** For community users, the Get Member Profile API supports context-based resolution. When membershipNumber isn’t provided, the API automatically returns the profile of the logged-in member.

## Resource


```nolang
/loyalty-programs/${loyaltyProgramName}/members
```

## Examples


```nolang
https://yourInstance.salesforce.com/services/data/v68.0/loyalty-programs/${baLoyalty}/members
```


```nolang
https://yourInstance.salesforce.com/services/data/v68.0/loyalty-programs/${baLoyalty}/members?memberId=007
```


```nolang
https://yourInstance.salesforce.com/services/data/v68.0/loyalty-programs/${baLoyalty}/members?membershipNumber=doc_member1
```


```nolang
https://yourInstance.salesforce.com/services/data/v68.0/loyalty-programs/${baLoyalty}/members?programCurrencyName=Yen
```

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`memberId`|String|The ID of the loyalty program member.|Required|55.0|
|`membershipNumber`|String|The membership number of the loyalty program member. If this value is omitted or empty, and the request is made by a logged-in community user, the API returns the member profile associated with the current user context.|Required|55.0|
|`programCurrencyName`|String|The name of the loyalty program currency associated with the member. Use this parameter to get the details of the member’s points-related information for a specific currency.|Optional|55.0|

**Note:** This field is optional if you provide the membership number.

**Note:** This field is optional if you provide the member ID.

## Response Body for GET

[Member Profile Output](https://developer.salesforce.com/docs/marketing/loyalty-api/responses/connect-responses-member-profile-output.md)

