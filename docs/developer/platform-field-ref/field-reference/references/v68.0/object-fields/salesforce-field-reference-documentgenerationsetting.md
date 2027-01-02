---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0d02af746375144c94fb335007906f6f0a80144145bc126e82fb44a2d50031f
title: DocumentGenerationSetting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-documentgenerationsetting.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-documentgenerationsetting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d00362d620b120b79beda629db1920a3f6ac73ffb134380f473aca442e8a57c2
products:
  - Salesforce Platform
---

# DocumentGenerationSetting

Represents an org's settings for automatic document generation from templates. This object is available in API version 54.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see DocumentGenerationSetting in the *Salesforce Contracts Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BatchDocGnrnPctLimitPerHour`|Batch Docgen Percent Limit Per Hour|percent| | |3|0|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`DocumentTemplateLibraryName`|Document Template Library Name|string| |255| | |
|`GenerationMechanism`|Generation Mechanism|picklist| |255| | |
|`GuestAccessNamedCredential`|Guest Access Named Credential|string| |255| | |
|`Id`|Document Generation Setting ID|id| |18| | |
|`InProgDocGenRqstTmot`|InProgress DocGen Request Time Out (hrs)|int|9| | | |
|`IsBatchDocGnrnEnabled`|Enable Batch Document Generation|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsInProgRqstTmotEnab`|Enable InProgress DocGen Request Time Out|boolean| | | | |
|`IsServerSideDocGenEnabled`|Enable Server-Side Document Generation|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`PreviewType`|Preview Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

