---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30a5960a71608c4193c4aa13bf0e8acf98f091085ba1a9112cdfa82b13a6a7dd
title: ConnectApi.AbstractRepositoryFile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-abstract-repository-file.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-repository-file.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f39056a6125a2bd6bf09c7f7fb58d600b302db8136bf8954d27ee39af4b57d9b
products:
  - Salesforce Platform
---

# ConnectApi.AbstractRepositoryFile

A repository file.

This class is abstract.

Subclass of [ConnectApi.AbstractRepositoryItem](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-repository-item.md).

Superclass of:

-   [ConnectApi.RepositoryFileDetail](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-repository-file-detail.md)
-   [ConnectApi.RepositoryFileSummary](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-repository-file-summary.md)

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`checkinComment`|String|Checkin comment of the file.|39.0|
|`contentBody`|String|Text of the file’s content if available, otherwise `null`.|43.0|
|`contentItem​Size`|Long|Length in bytes of the content of the file, including files that are larger than 2 GB.|65.0|
|`contentSize`|Integer|Length in bytes of the content of the file, for files that are smaller than 2 GB.|39.0|
|`downloadUrl`|String|URL to the repository file content.|39.0|
|`external​ContentUrl`|String|URL of this file’s content in the external system.|39.0|
|`external​DocumentUrl`|String|URL of this file in the external system.|39.0|
|`external​FilePermission​Information`|[`ConnectApi.ExternalFilePermissionInformation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-external-file-permission-information.md#connectapiexternalfilepermissioninformation)|External file permission information, such as available groups, available permission types, and current sharing status, or `null` if `includeExternalFilePermissionsInfo` is `false`.|39.0|
|`mimeType`|String|Mime type of the file.|39.0|
|`previewUrl​Thumbnail`|String|URL to the thumbnail preview (240 x 180 PNG).|39.0|
|`previewUrl​ThumbnailBig`|String|URL to the big thumbnail preview (720 x 480 PNG).|39.0|
|`previewUrl​ThumbnailTiny`|String|URL to the tiny thumbnail preview (120 x 90 PNG).|39.0|
|`previewsUrl`|String|URL to the previews.|39.0|
|`title`|String|Title of the file.|39.0|
|`versionId`|String|ID of the file version in the external system.|39.0|

