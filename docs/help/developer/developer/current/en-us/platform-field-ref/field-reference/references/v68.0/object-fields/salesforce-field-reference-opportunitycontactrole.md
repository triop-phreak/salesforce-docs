---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a12e7cc262c41d9328ad304f8e1830c8aa5aa2f08648ec26c1b113ec94d4ab4c
title: OpportunityContactRole
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-opportunitycontactrole.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-opportunitycontactrole.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 576e7a70e8847ad46466e3890b00290ba7d78d6f157fcb26b9a2b9ceb5a2b672
products:
  - Salesforce Platform
---

# OpportunityContactRole

Represents the role that a Contact plays on an Opportunity.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OpportunityContactRole](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_opportunitycontactrole.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Contact Role ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPrimary`|Primary|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OpportunityId`|Opportunity ID|reference| |18| | |
|`Role`|Role|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

