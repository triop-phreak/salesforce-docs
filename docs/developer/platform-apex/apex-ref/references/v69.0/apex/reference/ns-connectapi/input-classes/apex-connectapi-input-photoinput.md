---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9389d2ce8a0ec589aa4bcfedc1bce6bf7f7d9fcb544a94bf76fb6ee396b8cdfd
title: ConnectApi.PhotoInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-photoinput.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-photoinput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6241d5bdba2f62c7f8eac311e18daeb57600f0d71a3a835faf418d0bc70f48f
products:
  - Salesforce Platform
---

# ConnectApi.PhotoInput

Specify how to crop a photo that has already been uploaded.

|Property|Type|Description|Available version|
|--------|----|-----------|-----------------|
|`cropSize`|Integer|The length, in pixels, of any edge of the crop square.|29.0|
|`cropX`|Integer|The position X, in pixels, from the left edge of the image to the start of the crop square. Top left is position (0,0).|29.0|
|`cropY`|Integer|The position Y, in pixels, from the top edge of the image to the start of the crop square. Top left is position (0,0).|29.0|
|`fileId`|String|18 character ID of an existing file. The key prefix must be 069 and the file must be an image and be smaller than 2 GB. Images uploaded on the Group page and on the User page don’t have file IDs and therefore can’t be used.|25.0|
|`versionNumber`|Integer|Version number of the existing content. If not provided, the latest version is used.|25.0|

**See Also**  


-   [setPhotoWithAttributes(communityId, groupId, photo)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chattergroups-static-methods.md#setphotowithattributescommunityid-groupid-photo)
-   [setPhotoWithAttributes(communityId, groupId, photo, fileUpload)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chattergroups-static-methods.md#setphotowithattributescommunityid-groupid-photo-fileupload)
-   [updateRecommendationDefinitionPhotoWithAttributes(communityId, recommendationDefinitionId, photo)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-recommendations-static-methods.md#updaterecommendationdefinitionphotowithattributescommunityid-recommendationdefinitionid-photo)
-   [updateRecommendationDefinitionPhotoWithAttributes(communityId, recommendationDefinitionId, photo, fileUpload)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-recommendations-static-methods.md#updaterecommendationdefinitionphotowithattributescommunityid-recommendationdefinitionid-photo-fileupload)
-   [setPhotoWithAttributes(communityId, userId, photo)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-userprofiles-static-methods.md#setphotowithattributescommunityid-userid-photo)
-   [setPhotoWithAttributes(communityId, userId, photo, fileUpload)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-userprofiles-static-methods.md#setphotowithattributescommunityid-userid-photo-fileupload)

