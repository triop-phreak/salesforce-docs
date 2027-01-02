---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28af72aef060a740c63d39724c7678d08f1a5c4f8a71cf606c13ce1da42ca261
title: CaseContactRole
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-casecontactrole.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-casecontactrole.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de7a6b69f4b9283280b652c1de18a18d37cc11aaf82928c7481cebf087db248b
products:
  - Salesforce Platform
---

# CaseContactRole

Represents the role that a given Contact plays on a Case.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CaseContactRole](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_casecontactrole.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CasesId`|Case ID|reference| |18| | |
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Contact Role ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Role`|Role|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

