---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6c8163dc97187a221c6d8c6297de21e362ca7d075e8e51d0362f5414db3ce7c
title: OpportunityPartner
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-opportunitypartner.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-opportunitypartner.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d57e92cba60641f4b68bd4642e1229952defaf481f9c7e50f7aeb9e50de5cd51
products:
  - Salesforce Platform
---

# OpportunityPartner

This object represents a partner relationship between an Account and an Opportunity. An OpportunityPartner record is created automatically when a Partner record is created for a partner relationship between an account and an opportunity.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OpportunityPartner](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_opportunitypartner.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountToId`|Account ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Opportunity Partner ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPrimary`|Primary|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OpportunityId`|Opportunity ID|reference| |18| | |
|`ReversePartnerId`|Reverse Partner ID|reference| |18| | |
|`Role`|Role|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

