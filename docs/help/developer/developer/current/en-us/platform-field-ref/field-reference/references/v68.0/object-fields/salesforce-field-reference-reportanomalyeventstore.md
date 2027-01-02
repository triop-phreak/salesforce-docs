---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42a88e7a70f109ab67c11573b9d3263990003d1cdae5c46672922c197e70ed07
title: ReportAnomalyEventStore
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-reportanomalyeventstore.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-reportanomalyeventstore.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a22684f682453756985ecf49a2f930da37db1b110228e9477a6ea432809be0a9
products:
  - Salesforce Platform
---

# ReportAnomalyEventStore

Tracks anomalies in how users run or export reports, including unsaved reports. ReportAnomalyEventStore is an object that stores the event data of ReportAnomalyEvent. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ReportAnomalyEventStore in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedDate`|Created Date|datetime| | | | |
|`EvaluationTime`|Evaluation Time|double| | |18|0|
|`EventDate`|Event Date|datetime| | | | |
|`EventIdentifier`|Event ID|string| |80| | |
|`Id`|Report Anomaly Event Store ID|id| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoginKey`|Login Key|string| |24| | |
|`PolicyId`|Transaction Security Policy ID|reference| |18| | |
|`PolicyOutcome`|Policy Outcome|picklist| |255| | |
|`Report`|Report ID|string| |18| | |
|`ReportAnomalyEventNumber`|Event Name|string| |255| | |
|`Score`|Score|double| | |12|6|
|`SecurityEventData`|Event Data|textarea| |10000| | |
|`SessionKey`|Session Key|string| |24| | |
|`SourceIp`|Source IP Address|string| |255| | |
|`Summary`|Summary|textarea| |1000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserId`|User ID|reference| |18| | |
|`Username`|Username|string| |255| | |

## ReportAnomalyEventStoreFeed

Feed tracking for ReportAnomalyEventStore.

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

