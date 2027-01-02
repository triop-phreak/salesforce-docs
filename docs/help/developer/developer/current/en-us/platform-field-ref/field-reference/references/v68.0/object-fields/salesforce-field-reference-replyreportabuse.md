---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1981465dfa5b28aacaf19190d36ddd61d5794823ba1773d3a430e953f5a811c8
title: ReplyReportAbuse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-replyreportabuse.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-replyreportabuse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 928f765c88895abce1debef8f0672e97922e1486bff761ee6fb118f9af3abef3
products:
  - Salesforce Platform
---

# ReplyReportAbuse

Represents a user-reported abuse on a Reply in a Chatter Answers zone.

For more information, see ReplyReportAbuse in the *Object Reference for Salesforce and Lightning Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Reply Report Abuse ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Reply Report Abuse|string| |255| | |
|`Reason`|Reason|picklist| |255| | |
|`ReplyId`|Reply ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

