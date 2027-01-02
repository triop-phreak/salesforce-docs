---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e51ecd2c5c78e1a16cd65dcb91bb201adfba24b53526a5d2439a2073bd503672
title: CredentialStuffingEventStore
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-credentialstuffingeventstore.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-credentialstuffingeventstore.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc997a53cdd802962d04cbd4df8b0c20cffca7779cacefe39c6329af443de762
products:
  - Salesforce Platform
---

# CredentialStuffingEventStore

Tracks when a user successfully logs into Salesforce during an identified credential stuffing attack. Credential stuffing refers to large-scale automated login requests using stolen user credentials. CredentialStuffingEventStore is an object that stores the event data of CredentialStuffingEvent. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CredentialStuffingEventStore in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AcceptLanguage`|Accept-Language Header|string| |255| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CredentialStuffingEventNumber`|Event Name|string| |255| | |
|`EvaluationTime`|Evaluation Time|double| | |18|0|
|`EventDate`|Event Date|datetime| | | | |
|`EventIdentifier`|Event ID|string| |80| | |
|`Id`|Credential Stuffing Event Store ID|id| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoginKey`|Login Key|string| |24| | |
|`LoginType`|Login Type|picklist| |255| | |
|`LoginUrl`|Login URL|string| |255| | |
|`PolicyId`|Transaction Security Policy ID|reference| |18| | |
|`PolicyOutcome`|Policy Outcome|picklist| |255| | |
|`Score`|Score|double| | |12|6|
|`SessionKey`|Session Key|string| |24| | |
|`SourceIp`|Source IP Address|string| |255| | |
|`Summary`|Summary|textarea| |1000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserAgent`|User Agent|textarea| |1000| | |
|`UserId`|User ID|reference| |18| | |
|`Username`|Username|string| |255| | |

## CredentialStuffingEventStoreFeed

Feed tracking for CredentialStuffingEventStore.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentId`|Best Comment ID|reference| |18| | |
|`Body`|Body|textarea| |10000| | |
|`CommentCount`|Comment Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Feed Item ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LikeCount`|Like Count|int|9| | | |
|`LinkUrl`|Link URL|url| |1000| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |

