---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80e8603ad619cf60543d90005247f3d1e36ae52814239dbdeadb90169d230c3f
title: DigitalSignature
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-digitalsignature.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-digitalsignature.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c144299242ebba7c86825db026e536594fc25e91af1934755b62088c331d135
products:
  - Salesforce Platform
---

# DigitalSignature

Represents a signature captured on a service report in field service.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DigitalSignature](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_digitalsignature.htm) in the *Agentforce Life Sciences Developer Guide*, *Field Service Developer Guide*, and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeviceOs`|Device OS|string| |255| | |
|`DeviceType`|Device Type|string| |255| | |
|`DigitalSignatureNumber`|Signature Number|string| |255| | |
|`DocumentBody`|Digital Signature Body|base64| | | | |
|`DocumentContentType`|Digital Signature Content Type|picklist| |255| | |
|`DocumentLength`|Digital Signature Length|int|9| | | |
|`DocumentName`|Signature Document Name|string| |40| | |
|`Id`|Digital Signature ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent Record ID|reference| |18| | |
|`Place`|Place|string| |255| | |
|`SignatureType`|Type|picklist| |40| | |
|`SignedBy`|Signed By|string| |255| | |
|`SignedDate`|Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`WebBrowser`|Web Browser|string| |255| | |

