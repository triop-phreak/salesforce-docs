---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7def528ae33de3fae07845a11554059838e704eb6a5f3448c3964a211ef6bae4
title: ConnectApi.UserProfile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-user-profile.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-profile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a3d3484c43602046c1f8ccd40dadab7007a131d5004da5f99650b0dc598d712
products:
  - Salesforce Platform
---

# ConnectApi.UserProfile

Details necessary to render a view of a user profile.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`capabilities`|[`ConnectApi.UserCapabilities`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-capabilities.md)|The context user’s capabilities specific to the subject user’s profile.|29.0|
|`id`|String|The ID of the user attached to the profile.|29.0|
|`tabs`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.UserProfileTab`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-profile-tab.md#connectapiuserprofiletab)>|The tabs visible to the context user specific to the subject user’s profile.|29.0|
|`url`|String|The URL of the user’s profile.|29.0|
|`userDetail`|[`ConnectApi.UserDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-detail.md)|The details about the user attached to the profile.|29.0|

