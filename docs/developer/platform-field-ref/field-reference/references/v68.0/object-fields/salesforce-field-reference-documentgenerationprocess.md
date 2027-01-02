---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35c329c6d0f22c5fec0224434be939dc738a4badce5c643574c7d7181dddf4d7
title: DocumentGenerationProcess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-documentgenerationprocess.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-documentgenerationprocess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 989149af9637808824674303a8f25e459dda28f601cd66376305dd62f27e31c6
products:
  - Salesforce Platform
---

# DocumentGenerationProcess

Supports server-side document generation requests and responses. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see DocumentGenerationProcess in the *Salesforce Contracts Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdditionalMetadata`|Additional Metadata|textarea| |131072| | |
|`ContextTokenProcessingType`|Context Token Processing Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DataRaptorInput`|Data Mapper Input|textarea| |131072| | |
|`DocGenAdditionalInput`|DocGen Additional Input|textarea| |2000| | |
|`DocGenAdditionalInputType`|DocGen Additional Input Type|picklist| |255| | |
|`DocGenApiVersionType`|Doc Generation API Version Type|picklist| |255| | |
|`DocumentInputType`|Document Input Type|picklist| |255| | |
|`DocumentTemplateId`|Document Template ID|reference| |18| | |
|`EstimatedDocumentSize`|Estimated Document Size|int|9| | | |
|`HasDocGenFontSource`|Doc Generation Font Source|boolean| | | | |
|`Id`|Document Generation Process ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsLocalizationEnabled`|Localization Enabled|boolean| | | | |
|`IsSharedExternally`|Shared Externally|boolean| | | | |
|`IsTocUpdateRequired`|Table of Contents Update Required|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PdfDocIdentifiersList`|PDF Document Identifiers List|string| |255| | |
|`ReferenceObject`|Reference Object|string| |18| | |
|`RequestText`|Request Text|string| |255| | |
|`ResponseText`|Response Text|string| |255| | |
|`ShouldUseLargeFileSizeProc`|Use Large File Size Processing|boolean| | | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TokenData`|Token Data|textarea| |131072| | |
|`TokenDataContentDocumentId`|Content Document ID|reference| |18| | |
|`Type`|Type|picklist| |255| | |

## DocumentGenerationProcessShare

Sharing for DocumentGenerationProcess.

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

