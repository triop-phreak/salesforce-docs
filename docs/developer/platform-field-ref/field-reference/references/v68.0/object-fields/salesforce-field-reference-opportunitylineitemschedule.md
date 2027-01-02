---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ff17dcf69f4833feed570ccb371fb4cf14365e5e36708131fa95e6d5cfd55d9
title: OpportunityLineItemSchedule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-opportunitylineitemschedule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-opportunitylineitemschedule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39b606955173c6d7ca4f3d339c60fff33012a62669cafd7f584125e3ed90943b
products:
  - Salesforce Platform
---

# OpportunityLineItemSchedule

Represents information about the quantity, revenue distribution, and delivery dates for a particular OpportunityLineItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OpportunityLineItemSchedule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_opportunitylineitemschedule.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Comments|string| |80| | |
|`Id`|Schedule ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OpportunityLineItemId`|Line Item ID|reference| |18| | |
|`Quantity`|Quantity|double| | |18|2|
|`Revenue`|Revenue|currency| | |18|2|
|`ScheduleDate`|Schedule Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |40| | |

