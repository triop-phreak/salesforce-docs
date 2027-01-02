---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3903faef5db7ee27ffd7aa9b67bde273729ce58c6321458e09c3b220beeb1708
title: DevopsTestSuite
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-devopstestsuite.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-devopstestsuite.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94e24750176117aa66ea5fd7d65bfbd8e808f663bbef30fec6b039ef98ac3d9f
products:
  - Salesforce Platform
---

# DevopsTestSuite

Stores and manages collections of related test definitions that can be executed together as part of a DevOps pipeline. It serves as a logical grouping mechanism for tests sourced from external test providers, enabling teams to organize, configure, and execute sets of tests within specific pipelines and environments. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DevopsTestSuite](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_devopstestsuite.htm) in the *Object Reference for the Salesforce Platform*.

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
|`ExternalId`|External Id|string| |80| | |
|`Id`|Test Suite ID|id| |18| | |
|`IsActive`|Is Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SyncLogId`|Test Provider Sync Log ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TestProviderSpecificConfig`|Test Provider Specific Config|textarea| |5000| | |
|`UniqueKey`|Unique Key|textarea| |255| | |

## DevopsTestSuiteShare

Sharing for DevopsTestSuite.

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

