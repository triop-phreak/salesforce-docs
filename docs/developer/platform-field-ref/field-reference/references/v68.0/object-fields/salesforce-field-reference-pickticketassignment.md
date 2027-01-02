---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d55f0644282f1c7d2efc3082a6310b1b198dcce9560e7879affb13f87aebff3
title: PickTicketAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-pickticketassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-pickticketassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 220421cc8b57727945ed96cf66d71c0c18843febc45aa8f9636e82622d5b707c
products:
  - Salesforce Platform
---

# PickTicketAssignment

Represents the association of a FulfillmentOrder with a PickTicket. A PickTicket has one PickTicketAssignment for each FulfillmentOrder containing products to be picked as part of that PickTicket.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PickTicketAssignment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pickticketassignment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AttachedToId`|Fulfillment Order ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Pick Ticket Assignment Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`PickTicketAssignmentNumber`|Pick Ticket Assignment Number|string| |255| | |
|`PickTicketId`|Pick Ticket ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

