---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76d0860c40a6f8472206c0dc34f74d201d1ad7c30401c2636daddfdb26ddc4bd
title: OmniExtTrackingEventDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-omniexttrackingeventdef.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-omniexttrackingeventdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce22924f6b63c817fd0db690c0a49b1b611626f8ee135ed4f4a99790914991e0
products:
  - Salesforce Platform
---

# OmniExtTrackingEventDef

Represents a format for FlexCard or OmniScript user interaction data that a third-party Analytics system such as Google Analytics can accept. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see OmniExtTrackingEventDef in the *Omnistudio Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ComponentType`|Component Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Omni External Tracking Event Definition ID|id| |18| | |
|`InclusionRule`|Inclusion Rule|textarea| |32768| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`OmniExtTrackingDefId`|Omni External Tracking Definition ID|reference| |18| | |
|`OmniExtTrackingEventDefKey`|Omni External Tracking Event Definition Key|string| |40| | |
|`PayloadTemplate`|Payload Template|textarea| |32768| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

