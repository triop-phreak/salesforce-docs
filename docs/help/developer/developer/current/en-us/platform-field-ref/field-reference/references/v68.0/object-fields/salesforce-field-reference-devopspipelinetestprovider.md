---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5cb399722c7deec0be0b0f533c2004cfe2c2bd7a05784dd389b41182e2d35416
title: DevopsPipelineTestProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-devopspipelinetestprovider.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-devopspipelinetestprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce9540260c7d94de44790112f39c01edfe7eeca4f48b78c0080977aef3dd64da
products:
  - Salesforce Platform
---

# DevopsPipelineTestProvider

Establishes the association between a DevOps pipeline and an external test provider. It stores provider-specific configuration and project information required for integrating testing services into a pipeline. This object enables pipelines to connect with external testing platforms, manage provider settings, and facilitate the execution and synchronization of tests as part of the DevOps workflow. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DevopsPipelineTestProvider](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_devopspipelinetestprovider.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DevopsPipelineId`|DevopsPipeline ID|reference| |18| | |
|`DevopsTestProviderId`|DevopsTestProvider ID|reference| |18| | |
|`Id`|DevOps Pipeline Test Provider ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TestProviderProject`|Test Provider Project|string| |40| | |
|`TestProviderSpecificConfig`|Test Provider Specific Config|textarea| |255| | |

