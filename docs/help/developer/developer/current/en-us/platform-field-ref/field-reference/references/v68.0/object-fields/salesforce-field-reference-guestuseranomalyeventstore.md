---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 914125b686b6ed89fc256ad0d43bf2a31626622b4c89e630fc3cdc2f64bff25d
title: GuestUserAnomalyEventStore
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-guestuseranomalyeventstore.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-guestuseranomalyeventstore.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8b2b4fa4a7b1bf1b69af37b259e4a2c38998738f63cb4958fcba902bc392b31
products:
  - Salesforce Platform
---

# GuestUserAnomalyEventStore

Tracks data access anomalies that are caused by guest user permission misconfiguration. GuestUserAnomalyEventStore is an object that stores the event data of GuestUserAnomalyEvent. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see GuestUserAnomalyEventStore in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedDate`|Created Date|datetime| | | | |
|`EvaluationTime`|Evaluation Time|double| | |18|0|
|`EventDate`|Event Date|datetime| | | | |
|`EventIdentifier`|Event ID|string| |80| | |
|`GuestUserAnomalyEventNumber`|Event Name|string| |255| | |
|`Id`|Guest User Anomaly Event Store ID|id| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoginKey`|Login Key|string| |24| | |
|`PolicyId`|Transaction Security Policy ID|reference| |18| | |
|`PolicyOutcome`|Policy Outcome|picklist| |255| | |
|`RequestedEntities`|Requested Entities|textarea| |131000| | |
|`Score`|Score|double| | |12|6|
|`SecurityEventData`|Security Event Data|textarea| |131000| | |
|`SessionKey`|Session Key|string| |24| | |
|`SoqlCommands`|SOQL Commands|textarea| |131000| | |
|`SourceIp`|Source IP Address|string| |255| | |
|`Summary`|Summary|textarea| |1000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalControllerEvents`|Total Controller Events|int|9| | | |
|`UserAgent`|Current User Agent|string| |1000| | |
|`UserId`|User ID|reference| |18| | |
|`UserType`|Current User Type|string| |255| | |
|`Username`|Username|string| |255| | |

## GuestUserAnomalyEventStoreFeed

Feed tracking for GuestUserAnomalyEventStore.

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

