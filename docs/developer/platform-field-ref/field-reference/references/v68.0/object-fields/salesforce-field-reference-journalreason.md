---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b1066950f7100d10ef83bce121e8c04a439ed9b817fcbfed99348bcd6c183a8
title: JournalReason
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-journalreason.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-journalreason.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1315e54cf24a2b9ee2896d7878739461eb770e9dcec10df746af5f80c85157ab
products:
  - Salesforce Platform
---

# JournalReason

Represents a view that specifies the reason for the action that created a transaction journal. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see JournalReason in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApiName`|API Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Journal Reason ID|id| |18| | |
|`IsActive`|Is Active|picklist| |40| | |
|`JournalReasonType`|Journal Reason Type|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Master Label|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

