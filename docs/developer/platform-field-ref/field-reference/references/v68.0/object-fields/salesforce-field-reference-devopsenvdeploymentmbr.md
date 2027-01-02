---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2bb587f74a345f81b8c464df315ebf1d705a498580e7b5d5e6f7dd698092e09f
title: DevopsEnvDeploymentMbr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-devopsenvdeploymentmbr.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-devopsenvdeploymentmbr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af777f78cb0a9da29e5c5832a5f1be26c716bc64f3d9e7fa3f2bcba4ab6b6f4b
products:
  - Salesforce Platform
---

# DevopsEnvDeploymentMbr

Represents a metadata component or configuration data record included in a deployment to a DevOps Center pipeline environment. Use it to verify what was promoted or deployed. This object is available in API version 66.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DevopsEnvDeploymentMbr](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_devopsenvdeploymentmbr.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ChangeType`|Change Type|picklist| |255| | |
|`ChangedById`|ChangedBy ID|reference| |18| | |
|`ChangedOn`|Changed On|datetime| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DevopsEnvDeploymentId`|DevopsEnvDeployment ID|reference| |18| | |
|`Id`|DevOps Env Deployment Member ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MemberName`|Member Name|string| |255| | |
|`MemberType`|Member Type|string| |255| | |
|`Name`|Name|string| |255| | |
|`NumberOfRecords`|Number of Records|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`VersionNumber`|Version Number|int|9| | | |

## DevopsEnvDeploymentMbrFeed

Feed tracking for DevopsEnvDeploymentMbr.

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

## DevopsEnvDeploymentMbrHistory

History for tracked fields of DevopsEnvDeploymentMbr.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`DevopsEnvDeploymentMbrId`|DevOps Env Deployment Member ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Env Deployment Member History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

