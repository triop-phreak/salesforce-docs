---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a43851e85a64ed871b67ae7b927a2fc3a2c37e4d0f1f2e8aafcdeaac88dc9a2f
title: Account User Territory Information (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/resources/connect-resources-account-user-territory-information.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-resources-account-user-territory-information.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 253873bbc76037a072f9e2432de2917015b66435a937b125005284c10b9113ed
products:
  - Life Sciences
---

# Account User Territory Information (POST)

Get user details, including territories and additional user information.

## Resource


```nolang
/connect/life-sciences/commercial/account-user-territory-info
```

## Available Version

64.0

## HTTP Methods

POST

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

## Response Body for POST

[AccountUserTerritoryInfoOutputRepresentation](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/responses/connect-responses-account-user-territory-info.md)

