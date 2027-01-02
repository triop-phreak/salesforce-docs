---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7cd1408947027b0b37fb56483b6d09e94f8109f2d16f7ed36da0256c6608a54
title: DevopsEnvDeployment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-devopsenvdeployment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-devopsenvdeployment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70c038cf71ea0dce9a6639c4eac28472707e4c934b864ab9ffb74305a5c5f91a
products:
  - Salesforce Platform
---

# DevopsEnvDeployment

Represents a record created during the promotion or deployment process to track deployment actions, status, and associated details within a DevOps Center pipeline. This object is available in API version 66.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DevopsEnvDeployment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_devopsenvdeployment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BackSyncStageId`|BackSyncStage ID|reference| |18| | |
|`CheckDeployCompletionDate`|Check Deploy Completion Date|datetime| | | | |
|`CheckDeployDate`|Check Deploy Date|datetime| | | | |
|`CheckDeployIdentifier`|Check Deploy Id|string| |255| | |
|`CheckDeployRequestInfoId`|DevOps Request Info ID|reference| |18| | |
|`CheckDeployStatus`|Check Deploy Status|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DeployCompletionDate`|Deploy Completion Date|datetime| | | | |
|`DeployRequestInfoId`|DeployRequestInfo ID|reference| |18| | |
|`DeployStatus`|Deploy Status|picklist| |255| | |
|`DeploymentDate`|Deployment Date|datetime| | | | |
|`DeploymentIdentifier`|Deployment Id|string| |255| | |
|`DevopsPipelnStgPromId`|DevopsPipelnStgProm ID|reference| |18| | |
|`EndRevisionCounter`|End Revision Counter|int|9| | | |
|`Id`|DevOps Env Deployment ID|id| |18| | |
|`IsCheckDeploy`|Is Check Deploy|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsFullDeploy`|Is Full Deploy|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`RunTests`|Run Tests|textarea| |32768| | |
|`SelectedWorkItemIds`|Selected Work Item IDs|textarea| |32768| | |
|`StartRevisionCounter`|Start Revision Counter|int|9| | | |
|`Status`|Status|picklist| |255| | |
|`SwapStageId`|SwapStage ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetDeployOrgId`|TargetDeployOrg ID|reference| |18| | |
|`TestLevel`|Test Level|picklist| |255| | |

## DevopsEnvDeploymentFeed

Feed tracking for DevopsEnvDeployment.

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

## DevopsEnvDeploymentHistory

History for tracked fields of DevopsEnvDeployment.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`DevopsEnvDeploymentId`|DevOps Env Deployment ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Env Deployment History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

