---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5cb2eed0a845b155e393dc9f790309ca7d29f8d32a4b43f23d581042c374aa43
title: CareBnftVrfyRqstStsChgEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-carebnftvrfyrqststschgevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-carebnftvrfyrqststschgevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fd1755db4b0eea5cb9691d9ef70b9e62deb9207617f03848bfa740e49066ae4
products:
  - Salesforce Platform
---

# CareBnftVrfyRqstStsChgEvent

Notifies subscribers of changes to the status of a care benefit verify request. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CareBnftVrfyRqstStsChgEvent in the *Agentforce Health Developer Guide* and *Agentforce Life Sciences Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventCreationDateTime`|Event Creation Date Time|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`RecordIdentifier`|Record Identifier|string| |255| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`Status`|Status|string| |255| | |

