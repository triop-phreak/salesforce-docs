---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 493b216bcaff62f60135c87c8daf49a2fd1cee6c6f3413f0a0f05058053880d4
title: Program Application Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/business-apis/connect-responses-program-application-output.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-responses-program-application-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75ffb1d1ab384f724d58048f9ec53d21efb74d1ce282618bd4b17c02dd9a0f52
products:
  - Energy and Utilities
---

# Program Application Output

Output representation of an application request to a Program.

## JSON Example


```nolang

{
  "success": true, 
  "message": "Your application has been submittted successfully",
  "applicationId": "IA-0000000456"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`applicationId`|String|Tracking number for an application.|Small, 58.0|58.0|
|`message`|String|Response message.|Small, 58.0|58.0|
|`success`|Boolean|Indicates if the application is successfully created (`true`) or not (`false`).|Small, 58.0|58.0|

