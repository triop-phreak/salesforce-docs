---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0db39396b6961b4211289f255eade45e782d9fd89fd508854774c248deffa663
title: Link Program Member Partner
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-link-program-member-partner.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-link-program-member-partner.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30062daf24ad0842d56d89257aeb10d09ed38757d938868cceee6f9fc4045a36
products:
  - Loyalty Management
---

# Link Program Member Partner

Output representation of the program member and partner linkage request.

## JSON example


```nolang
{
  "linkNumber": "00000028",
  "message": null,
  "status": true
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`linkNumber`|String|Unique identifier for the program member and partner linkage.|Big, 66.0|66.0|
|`message`|String|Message displayed when a loyalty program member is linked to a partner.|Big, 66.0|66.0|
|`status`|Boolean|Indicates whether the API request was successful (`true`) or not (`false`).|Big, 66.0|66.0|

