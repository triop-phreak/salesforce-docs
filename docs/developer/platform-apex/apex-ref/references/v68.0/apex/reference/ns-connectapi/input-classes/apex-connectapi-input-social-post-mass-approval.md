---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a23ce5c5372c875a15acb9892da071d93a37a0c39bf1496d5522add1875d970c
title: ConnectApi.SocialPostMassApprovalInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-social-post-mass-approval.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-social-post-mass-approval.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1127de20d89210026603742a90d5bfa17f41fbc968dd032403706b5b054a905a
products:
  - Salesforce Platform
---

# ConnectApi.SocialPostMassApprovalInput

List of social post ids and the action to approve or reject publishing them.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`isApproved`|Boolean|Specifies whether to approve (`true`) or reject (`false`) publishing the social posts. If unspecified, defaults to `false`.|Optional|46.0|
|`socialPost​IdList`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|A list of up to 200 social post IDs.|Required|46.0|

