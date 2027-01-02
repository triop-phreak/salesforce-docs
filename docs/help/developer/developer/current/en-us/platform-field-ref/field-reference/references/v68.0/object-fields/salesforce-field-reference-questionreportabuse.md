---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2429f601c756197c4234b2782dd94d264dfa87a4cb6bdc37d51c98ae8ace33c4
title: QuestionReportAbuse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-questionreportabuse.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-questionreportabuse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e313d9cd7b5e6a7e4f6c531d379d48c367a90aa83f6f996d2b84b232776d58b
products:
  - Salesforce Platform
---

# QuestionReportAbuse

Represents a user-reported abuse on a Question in a Chatter Answers zone.

For more information, see QuestionReportAbuse in the *Object Reference for Salesforce and Lightning Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Question Report Abuse ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Question Report Abuse|string| |255| | |
|`QuestionId`|Question ID|reference| |18| | |
|`Reason`|Reason|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

