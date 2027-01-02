---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d768248827e7d7525584cf10a9adf19d699a7ba5308e48ac179dbe633ab942b
title: Club Member Enrollment Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-response-club-member-enrollment-detail.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-response-club-member-enrollment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97aa163af06427f127ccbb1069d063e4cb6ebc80396768fc61353eeab987dbcc
products:
  - Loyalty Management
---

# Club Member Enrollment Details

Represents the output for Club Member Enrollment API.

## JSON Example


```nolang
{
    "clubMembershipNumber":"NAME5",
    "message":null,
    "status":true
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`clubMembershipNumber`|String|The membership number of the club member.|Small, 63.0|63.0|
|`message`|String|The message explaining why the request failed.|Small, 63.0|63.0|
|`status`|Boolean|Indicates whether the request succeeded (true) or failed (false).|Small, 63.0|63.0|

