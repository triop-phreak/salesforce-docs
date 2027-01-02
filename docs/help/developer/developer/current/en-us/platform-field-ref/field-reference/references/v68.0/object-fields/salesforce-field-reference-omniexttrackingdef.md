---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b256001bfbaba62fe34f77585f59393111a29e861d4384b2581d8ff371882b5c
title: OmniExtTrackingDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-omniexttrackingdef.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-omniexttrackingdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70c70baaed5e0fcf2082d2fc2c620279d9d0ae3741cf40a3136b2f2b5bc9a35c
products:
  - Salesforce Platform
---

# OmniExtTrackingDef

Represents a connection between an OmniTrackingGroup in OmniAnalytics and a third-party Analytics system such as Google Analytics. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see OmniExtTrackingDef in the *Omnistudio Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Omni External Tracking Definition ID|id| |18| | |
|`IsActive`|Is Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`OmniExtTrackingDefKey`|Omni External Tracking Definition Key|string| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TrackingFrameworkInformation`|Tracking Framework Information|textarea| |32768| | |
|`TrackingServiceProvider`|Tracking Service Provider|picklist| |255| | |

