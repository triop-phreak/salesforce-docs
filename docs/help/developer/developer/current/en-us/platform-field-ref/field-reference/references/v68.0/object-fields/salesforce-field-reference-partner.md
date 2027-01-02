---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee9151b35ff1b8655d9969d13c39ae9e9e294e0bb043cbcf2127c84d96ecb86a
title: Partner
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-partner.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-partner.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13ece3ade114dd065a3d627250172d71af3adb98f51350cadcd62bc952b9d830
products:
  - Salesforce Platform
---

# Partner

Represents a partner relationship between two Account records or between an Opportunity record and an Account record.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Partner](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_partner.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountFromId`|Account From ID|reference| |18| | |
|`AccountToId`|Account To ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Partner ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPrimary`|Primary|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OpportunityId`|Opportunity ID|reference| |18| | |
|`ReversePartnerId`|Reverse Partner ID|reference| |18| | |
|`Role`|Role|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

