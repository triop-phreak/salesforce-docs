---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0a7eb46ce13be4d0404f35fdd3aacae1ebb03a8b261d81c0cb7ab3403f05ed1
title: ApexEmailNotification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-apexemailnotification.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-apexemailnotification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d19004ce0779e98d9b8d46ce4508e8a236a5eec14b0a939a6692b3a32877fa08
products:
  - Salesforce Platform
---

# ApexEmailNotification

Stores a Salesforce user ID or external email address to be notified when unhandled Apex exceptions occur. This object is available in API version 35.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ApexEmailNotification](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_apexemailnotification.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Email`|email|string| |255| | |
|`Id`|Apex Email Notification ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserId`|User ID|reference| |18| | |

