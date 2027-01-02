---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72ebf124b6756fb403aaa39ae75a89e3dd04c81c935b3ceb8bc481726d168f64
title: AccountPartner
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-accountpartner.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-accountpartner.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f26b8ce14588b405999d5d9108abe885f92ef2767a71e711296c6764dfe1f40
products:
  - Salesforce Platform
---

# AccountPartner

This object represents a partner relationship between two Account records. An AccountPartner record is created automatically when a Partner record is created for a partner relationship between two accounts. An AccountPartner record is also created automatically between an account and an opportunity’s account when a Partner record is created between an account and an opportunity.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AccountPartner](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_accountpartner.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountFromId`|Account ID|reference| |18| | |
|`AccountToId`|Account ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Account Partner ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPrimary`|Primary|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OpportunityId`|Opportunity ID|reference| |18| | |
|`ReversePartnerId`|Reverse Partner ID|reference| |18| | |
|`Role`|Role|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

