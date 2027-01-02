---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ccba4290243b7cbc2254bac3aff6cfae29e1dc67ddfc7bbeb9c7194c287f4978
title: LoginAnomalyEventStore
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loginanomalyeventstore.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loginanomalyeventstore.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64d4a725b810f7e10764a6ee4bbbe98fcc436c77c578be24fef747185255c284
products:
  - Salesforce Platform
---

# LoginAnomalyEventStore

Stores the records of data access anomalies that are caused by potentially malicious login actions. This object is available in API version 64.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoginAnomalyEventStore in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedDate`|Created Date|datetime| | | | |
|`EvaluationTime`|Evaluation Time|double| | |18|0|
|`EventDate`|Event Date|datetime| | | | |
|`EventIdentifier`|Event ID|string| |80| | |
|`FeatureContribution`|FeatureContribution|double| | |12|6|
|`FeatureName`|FeatureName|string| |100| | |
|`FeatureValue`|FeatureValue|double| | |12|6|
|`Id`|Login Anomaly Event Store ID|id| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoginAnomalyEventNumber`|Event Name|string| |255| | |
|`LoginKey`|Login Key|string| |24| | |
|`PolicyId`|Transaction Security Policy ID|reference| |18| | |
|`PolicyOutcome`|Policy Outcome|picklist| |255| | |
|`Score`|Score|double| | |12|6|
|`SecurityEventData`|SecurityEventData|textarea| |131000| | |
|`SessionKey`|Session Key|string| |24| | |
|`SourceIp`|Source IP Address|string| |255| | |
|`Summary`|Summary|textarea| |1000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserId`|User ID|reference| |18| | |
|`Username`|Username|string| |255| | |

## LoginAnomalyEventStoreFeed

Feed tracking for LoginAnomalyEventStore.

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

