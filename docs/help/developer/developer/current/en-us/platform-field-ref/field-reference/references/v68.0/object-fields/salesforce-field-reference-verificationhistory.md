---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ceeb2a1c68539aa1a24bd00fc98813f4e2601bb865b893f57dda25b981271cb6
title: VerificationHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-verificationhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-verificationhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0106da994b4e661993ed542abd2d80e5b90695a0d1f25a68fda4a323316098a4
products:
  - Salesforce Platform
---

# VerificationHistory

Represents the past six months of your org users’ attempts to verify their identity. This object is available in API version 36.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [VerificationHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_verificationhistory.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Activity`|User Activity|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventGroup`|Verification Attempt|int|9| | | |
|`Id`|Identity Verification ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LoginGeoId`|Login Geo Data ID|reference| |18| | |
|`LoginHistoryId`|Login History ID|reference| |18| | |
|`Policy`|Triggered By|picklist| |255| | |
|`Remarks`|Activity Message|string| |255| | |
|`ResourceId`|Connected App ID|reference| |18| | |
|`SourceIp`|Source IP|string| |200| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserId`|User ID|reference| |18| | |
|`VerificationMethod`|Method|picklist| |255| | |
|`VerificationTime`|Time|datetime| | | | |

