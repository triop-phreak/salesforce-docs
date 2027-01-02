---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0776c62aa8eb1829fb0954708e350f89383f695fdab81c2d693f19754f3117b5
title: PersnlBatchDecision
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-persnlbatchdecision.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-persnlbatchdecision.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f69a6d5fa8ec8e79cf8829226cfdbb490de5ab76bc4902619509901497d696f6
products:
  - Salesforce Platform
---

# PersnlBatchDecision

Represents a batch personalization that delivers personalization decisions (content or recommendations) to a customer segment. Available in API version 64.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PersnlBatchDecision](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_persnlbatchdecision.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActivationTriggerType`|Activation Trigger Type|picklist| |255| | |
|`BatchStatus`|State|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataSpaceId`|Data Space ID|reference| |18| | |
|`Description`|Description|string| |255| | |
|`DeveloperName`|Batch Personalization API Name|string| |80| | |
|`ErrorCode`|Fault Code|picklist| |255| | |
|`Id`|Batch Personalization ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRemote`|Is Remote|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastRefresh`|Last Refreshed On|datetime| | | | |
|`LastSuccessfulRefresh`|Last Successful Refresh|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LatestRefreshedStatus`|Last Refresh Status|picklist| |255| | |
|`MarketSegmentId`|Segment ID|reference| |18| | |
|`ModelRevision`|Model Revision|int|9| | | |
|`ModelVersion`|Model Version|int|9| | | |
|`Name`|Batch Personalization Name|string| |255| | |
|`RefreshMode`|Refresh Type|picklist| |255| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

