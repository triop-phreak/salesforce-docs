---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa3d3b848fbb92c812038d8f15ba14039e5bddadbdf7bf11b2d9859c5faaaf77
title: Dashboard
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-dashboard.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-dashboard.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d214e63e5231efe28a528168c85d9f81f4f37715bd7211ccfb7cf83dc8a1dc0f
products:
  - Salesforce Platform
---

# Dashboard

Represents a dashboard, which shows data from custom reports as visual components. Access is read-only. This object is available in API version 20.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Dashboard](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_dashboard.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BackgroundDirection`|Background Fade Direction|picklist| |40| | |
|`BackgroundEnd`|Ending Color|int|9| | | |
|`BackgroundStart`|Starting Color|int|9| | | |
|`ChartTheme`|Chart Background|picklist| |40| | |
|`ColorPalette`|Color Palette|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DashboardResultRefreshedDate`|Last refreshed for this user|string| |256| | |
|`DashboardResultRunningUser`|Running as|string| |256| | |
|`Description`|Description|string| |255| | |
|`DeveloperName`|Dashboard Unique Name|string| |80| | |
|`FolderId`|Folder ID|reference| |18| | |
|`FolderName`|Folder Name|string| |256| | |
|`Id`|Dashboard ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LeftSize`|Left Size|picklist| |40| | |
|`MiddleSize`|Middle Size|picklist| |40| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`RightSize`|Right Size|picklist| |40| | |
|`RunningUserId`|Running User ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TextColor`|Text Color|int|9| | | |
|`Title`|Title|string| |80| | |
|`TitleColor`|Title Color|int|9| | | |
|`TitleSize`|Title Size|int|9| | | |
|`Type`|Dashboard Running User|picklist| |40| | |

## DashboardFeed

Feed tracking for Dashboard.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentId`|Best Comment ID|reference| |18| | |
|`Body`|Body|textarea| |10000| | |
|`CommentCount`|Comment Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Feed Item ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LikeCount`|Like Count|int|9| | | |
|`LinkUrl`|Link URL|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

