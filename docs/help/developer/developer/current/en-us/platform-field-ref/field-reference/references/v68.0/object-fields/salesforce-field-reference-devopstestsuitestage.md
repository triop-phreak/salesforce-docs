---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 252584d7bbcd1ec2a24e985a32847a05270bb3b1bdd995c25aa4e1f37718dc86
title: DevopsTestSuiteStage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-devopstestsuitestage.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-devopstestsuitestage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd04316528e5c4d29ccf463e0eae59b66a69d1ca85c9a0c3c08864d310a6b75e
products:
  - Salesforce Platform
---

# DevopsTestSuiteStage

Represents the association between a Test Suite and a Pipeline Stage within the DevOps process. It is used to configure which test suites are executed at specific pipeline stages and optionally link quality gates that must be evaluated before progressing through the deployment pipeline. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DevopsTestSuiteStage](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_devopstestsuitestage.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DevopsPipelineStageTriggerId`|DevopsPipelineStageTrigger ID|reference| |18| | |
|`DevopsQualityGateId`|DevopsQualityGate ID|reference| |18| | |
|`Id`|Test Suite Stage ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsQualityGateEnabled`|Is Quality Gate Enabled|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TestSuiteId`|Test Suite ID|reference| |18| | |

## DevopsTestSuiteStageShare

Sharing for DevopsTestSuiteStage.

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

