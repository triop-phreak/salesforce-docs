---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 838f3dcec44e667247aab016029c42effd3f82c00eafd6b63dcf029b07cd9e41
title: DevopsTest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-devopstest.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-devopstest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f0b998ce95a4486bcbd1d41e8df699e22b2032208318863c4495fe8e19f5315
products:
  - Salesforce Platform
---

# DevopsTest

Stores and manages individual test definitions within the DevOps testing framework. It maintains metadata about tests imported from external test providers, including test type, severity, execution status, configuration details, and associations with pipelines and environments. This object enables the organization, tracking, and execution of tests as part of automated quality assurance and deployment processes. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DevopsTest](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_devopstest.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DefinitionInTestProvider`|Definition In Test Provider|url| |255| | |
|`Description`|Description|textarea| |5000| | |
|`DevopsPipelineId`|DevopsPipeline ID|reference| |18| | |
|`DevopsTestProviderId`|DevopsTestProvider ID|reference| |18| | |
|`EnvironmentId`|DevOps Environment ID|reference| |18| | |
|`ExternalId`|External Id|string| |255| | |
|`Id`|Test Id|id| |18| | |
|`IsActive`|Is Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsEssential`|Is Essential|boolean| | | | |
|`LastExecutionStatus`|Last Execution Status|picklist| |255| | |
|`LastExecutionTime`|Last Execution Time|datetime| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Severity`|Severity|picklist| |255| | |
|`Subtype`|Subtype|string| |40| | |
|`SyncLogId`|Test Provider Sync Log ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TestClass`|Test Class|string| |40| | |
|`TestProviderSpecificConfig`|Test Provider Specific Config|textarea| |5000| | |
|`Type`|Type|picklist| |255| | |
|`UniqueKey`|Unique Key|textarea| |255| | |

## DevopsTestShare

Sharing for DevopsTest.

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

