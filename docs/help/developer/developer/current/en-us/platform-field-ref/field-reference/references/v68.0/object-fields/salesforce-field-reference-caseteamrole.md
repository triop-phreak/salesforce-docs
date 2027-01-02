---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c101790110f5ea902a16aa4f7a78705c27371644f433c3dfea84b1a610016a28
title: CaseTeamRole
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-caseteamrole.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-caseteamrole.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d5ff3f622176b40aafef980e64caea10ddcb738cf4501753ddf84e7d0dd10f6
products:
  - Salesforce Platform
---

# CaseTeamRole

Represents a case team role. Every case team member has a role on a case, such as “Customer Contact” or “Case Manager.”

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CaseTeamRole](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_caseteamrole.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Access Level|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Team Role Id|id| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |80| | |
|`PreferencesVisibleInCSP`|Visible in Customer Portal|boolean| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

