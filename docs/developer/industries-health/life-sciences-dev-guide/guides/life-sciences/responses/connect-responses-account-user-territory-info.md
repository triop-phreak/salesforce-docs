---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4602f0b8b002de0bf9b93e332a1a5a7f82560d6f5c037e9734fbe1271df3a447
title: Account User Territory Info
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/responses/connect-responses-account-user-territory-info.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-account-user-territory-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc72617116063a8c0b18b225306ad545cf7b639a56cc4c1e6cd92a0387af15ef
products:
  - Life Sciences
---

# Account User Territory Info

The details of the users and the territories associacted with the account.

## JSON example


```nolang
{
  "code": "200",
  "message": null,
  "response": {
    "warnings": null,
    "UserTerritoryInfo": [
      {
        "userInformation": {
          "Name": "John Doe",
          "IsActive": true,
          "Username": "jdoe@example.org",
          "Id": "005xx00000ElNh3xxF"
        },
        "territoryInformation": {
          "Name": "RD - Midwest 20A",
          "Id": "0MISxx00000NLzpxxG"
        }
      },
      {
        "userInformation": {
          "Name": "Peter Pan",
          "IsActive": true,
          "Username": "ppan@example.com",
          "Id": "005xx00000Enxi1xxB"
        },
        "territoryInformation": {
          "Name": "RD - Midwest 20A",
          "Id": "0MISxx00000NLzpxxG"
        }
      }
    ],
    "errors": null
  },
  "success": true
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|String|The API response code.|Small, 64.0|64.0|
|`message`|String|If the parameters were invalid, this property contains the error message.|Small, 64.0|64.0|
|`response`|Map \<String, Object>|Data related to the users and territories|Small, 64.0|64.0|
|`success`|Boolean|This flag indicates if the request was successful or not..|Small, 64.0|64.0|

