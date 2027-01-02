---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30e20a9464b8a0d459141899848f90c4a735ecf578632e3afe275696616a27fb
title: Unlink Program Member Partner
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-unlink-program-member-partner.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-unlink-program-member-partner.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 974629ef864adfb31802a00ef6f00234769caa404474aca4bbb75ddd6faa72a4
products:
  - Loyalty Management
---

# Unlink Program Member Partner

Output representation of the program member and partner unlink request.

## JSON example


```nolang
{
  "message": null,
  "status": true
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`message`|String|Message displayed when a loyalty program member is unlinked from a partner.|Big, 66.0|66.0|
|`status`|Boolean|Indicates whether the API request was successful (`true`) or not (`false`).|Big, 66.0|66.0|

