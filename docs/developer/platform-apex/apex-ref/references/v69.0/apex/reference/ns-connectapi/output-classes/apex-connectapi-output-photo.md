---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51b043041731e906a2d977ba5efb0af7c48456f49bb629d75bcbe16957853a31
title: ConnectApi.Photo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-photo.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-photo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae1e54c4bc017fb99ca269e0495fd0a246039b07098590c06157d6a884d169e1
products:
  - Salesforce Platform
---

# ConnectApi.Photo

Profile photo.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`fullEmailPhotoUrl`|String|A temporary URL to the large profile picture. The URL expires after 30 days and is available to unauthenticated users.|28.0|
|`largePhotoUrl`|String|URL to the large profile picture. The default width is 200 pixels, and the height is scaled so the original image proportions are maintained.<br/>If a user hasn’t uploaded a photo, this URL points to a default photo. If the user hasn’t uploaded a photo and the request header included `X-Connect-Theme: Salesforce1`, this URL points to a default photo based on a theme that the admin selected for the org.|28.0|
|`mediumPhotoUrl`|String|URL to the medium profile picture. The default width is 160 pixels, and the height is scaled so the original image proportions are maintained.<br/>If a user hasn’t uploaded a photo, this URL points to a default photo. If the user hasn’t uploaded a photo and the request header included `X-Connect-Theme: Salesforce1`, this URL points to a default photo based on a theme that the admin selected for the org.|37.0|
|`photoVersionId`|String|18–character ID to that version of the photo|28.0|
|`smallPhotoUrl`|String|URL to the small profile picture. The default size is 64x64 pixels.<br/>If a user hasn’t uploaded a photo, this URL points to a default photo. If the user hasn’t uploaded a photo and the request header included `X-Connect-Theme: Salesforce1`, this URL points to a default photo based on a theme that the admin selected for the org.|28.0|
|`standardEmail​PhotoUrl`|String|A temporary URL to the small profile. The URL expires after 30 days and is available to unauthenticated users.|28.0|
|`url`|String|A resource that returns a Photo object: for example, `/services/data/v67.0/chatter/users/005D0000001LL8OIAW/photo`.|28.0|

**See Also**  


-   [ConnectApi.ChatterGroup](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-chatter-group.md)
-   [ConnectApi.RecommendationDefinition](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-recommendation-definition.md)
-   [ConnectApi.User](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-user.md)

