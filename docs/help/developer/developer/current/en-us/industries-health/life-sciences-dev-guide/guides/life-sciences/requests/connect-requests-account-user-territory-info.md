---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 040465421725c7926d12906f82dedfbcd462363e4e903d118e1c94fd9dece6fd
title: Account User Territory Info Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/requests/connect-requests-account-user-territory-info.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-account-user-territory-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9bbc348d41b6a79bfc6703577d04630ad23d7c97e636368e2d0bc4b924f8b8ed
products:
  - Life Sciences
---

# Account User Territory Info Input

Input representation of the Account User Territory Information.

## JSON Example


```nolang
{
"accountId":"00xxG00000n6bbxxAA",
"fieldNames":["City","IsActive","LanguageLocaleKey"]
}

```

## Properties

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`accountId`|String|The ID of the user. Using this ID, this API fetches users associated with territories linked to this account.|Required|64.0|
|`fieldNames`|\<list>String|The additional user fields that you want to retrieve. The user ID and name is fetched by default.|Optional|64.0|

