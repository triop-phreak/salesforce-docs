---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a16bfaee8ec4197a14caf7161d6e7633dc9203a8ecdc849838f8a3b26a7c4e0
title: OmniTrackingGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-omnitrackinggroup.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-omnitrackinggroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b73cfda0b492bc8bd511e14508ea56585ef93a0f66f76838883ba1879ec0d23
products:
  - Salesforce Platform
---

# OmniTrackingGroup

Represents a group of FlexCard and OmniScript components that have their user interactions tracked together in OmniAnalytics. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see OmniTrackingGroup in the *Omnistudio Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`DeveloperName`|Name|string| |80| | |
|`EndDate`|End Date|date| | | | |
|`GroupType`|Group Type|picklist| |255| | |
|`Id`|Omni Tracking Group ID|id| |18| | |
|`IsActive`|Is Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`MaxAgeInDays`|Max Age In Days|int|9| | | |
|`OmniExtTrackingDefId`|Omni External Tracking Definition ID|reference| |18| | |
|`OmniTrackingGroupKey`|Omni Tracking Group Key|string| |40| | |
|`StartDate`|Start Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

