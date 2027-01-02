---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91a604f99e5b69700253eec8408b06d093c4fa2b649b59972278ae689c1f6c64
title: ConnectApi.InviteInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-invite-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-invite-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa78f7bd62d1eb58ec55591143296cf3e46a43a589277c7e6ec9a41955e49f92
products:
  - Salesforce Platform
---

# ConnectApi.InviteInput

An invitation.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`invitees`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<`String`>|List of email addresses to send the invitation to.|Required|39.0|
|`message`|String|Message to include in the invitation.|Optional|39.0|

