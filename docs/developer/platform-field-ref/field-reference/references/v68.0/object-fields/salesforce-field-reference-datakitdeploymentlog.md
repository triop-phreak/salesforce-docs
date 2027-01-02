---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b1d4f909c9362bb7cf8a10e45680aefea4b825486a955d06f993f953a09aa7b
title: DataKitDeploymentLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-datakitdeploymentlog.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-datakitdeploymentlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3855e65eced38b373f60d68574866018c81de60db5b1d80162b5bfac30b0acd9
products:
  - Salesforce Platform
---

# DataKitDeploymentLog

Represents the log details of a data kit component deployment. This object is available in API version 61.0 or later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DataKitDeploymentLog](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_datakitdeploymentlog.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BundleName`|Bundle Name|string| |100| | |
|`ComponentName`|Component Name|string| |100| | |
|`ComponentTemplateId`|Component Template ID|reference| |18| | |
|`ComponentType`|Component Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DataKitName`|Data Kit Name|string| |100| | |
|`DataPackageKitDefinition`|Data Package Kit Definition ID|picklist| |255| | |
|`DataSpaceName`|Data Space Name|string| |100| | |
|`DeployExtensionIdentifier`|Deploy Extension Identifier|string| |18| | |
|`DeployJob`|Deploy Job|string| |80| | |
|`DeploymentAction`|Deployment Action|picklist| |255| | |
|`DeploymentError`|Deployment Error|textarea| |128000| | |
|`DeploymentStatus`|Deployment Status|picklist| |255| | |
|`FileBasedComponentTemplate`|Component Template Name|string| |100| | |
|`FlowInterviewIdentifier`|Flow Interview Identifier|string| |80| | |
|`Id`|Data Kit Deployment Log ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`JobIdentifier`|Job Identifier|string| |80| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PublisherOrgComponentId`|Publisher Org Component ID|reference| |18| | |
|`SubscriberOrgComponentId`|Subscriber Org Component ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TemplateVersion`|Template Version|double| | |18|0|

## DataKitDeploymentLogShare

Sharing for DataKitDeploymentLog.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

