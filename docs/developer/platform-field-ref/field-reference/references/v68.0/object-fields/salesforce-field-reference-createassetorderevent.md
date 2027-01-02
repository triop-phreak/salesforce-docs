---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0cae134eb011ba198312f7ce6953c2115b37863e38a7fff3bbc50363ae5f4533
title: CreateAssetOrderEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-createassetorderevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-createassetorderevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a14da3970ae55d68c5d30abdcf66db594fc33f2e2e71f1e73bf1790c01e5a41
products:
  - Salesforce Platform
---

# CreateAssetOrderEvent

Notifies subscribers that the process started by the /actions/standard/createOrUpdateAssetFromOrder or /actions/standard/createOrUpdateAssetFromOrderItem request is complete. If the process is successful, use this event to learn about the new assets. If the request isn't successful, use this event to learn about the errors and how to fix them. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CreateAssetOrderEvent in the *Platform Events Developer Guide* and *Transaction Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssetDetails`|Create Asset Order Detail Event ID|complexvalue| | | | |
|`CorrelationIdentifier`|Correlation Identifier|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`IsLastEvent`|Final Event|boolean| | | | |
|`OrderIdentifier`|Order|string| |40| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`RequestIdentifier`|Request Identifier|string| |80| | |

