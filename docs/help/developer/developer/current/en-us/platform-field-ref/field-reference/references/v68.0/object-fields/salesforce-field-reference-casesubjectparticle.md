---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d513afebcb049f7ec337a97d91f9074a09fa68bff4f693605688bf86d651029e
title: CaseSubjectParticle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-casesubjectparticle.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-casesubjectparticle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4ab98fb0d875d986b7c60d187f3e09b74c56eba15b1e4b182cdcf5f90f20835
products:
  - Salesforce Platform
---

# CaseSubjectParticle

Represents the Social Business Rules custom format for the Case Subject field on cases created from inbound social posts. This object is available in API version 41.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CaseSubjectParticle](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_casesubjectparticle.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Case Subject Particle ID|id| |18| | |
|`Index`|Index|int|9| | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TextField`|Freeform Text Field|string| |255| | |
|`Type`|Type|picklist| |255| | |

