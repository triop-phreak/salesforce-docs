---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e373d5cf02fd960818849979bdaa1c73a11c1dda50c10177f1ff85ab535f95a0
title: CreateAssetOrderDtlEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-createassetorderdtlevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-createassetorderdtlevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ca266ddcd74973b733811e7eb9f0698da6ce5ad9f22f599487ecd537a3adb22
products:
  - Salesforce Platform
---

# CreateAssetOrderDtlEvent

Contains information about an attempt to create or update an asset as a result of /actions/standard/createOrUpdateAssetFromOrder. If the request was successful, the event shows information about the asset. If the request failed, the event shows error information. This object is included in an `CreateAssetOrderEvent` message. You can't subscribe to `CreateAssetOrderDtlEvent` directly. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CreateAssetOrderDtlEvent in the *Platform Events Developer Guide* and *Transaction Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssetId`|Asset ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ErrorCode`|Error Code|string| |255| | |
|`ErrorMessage`|Error Message|string| |1000| | |
|`EventUuid`|Event UUID|string| |36| | |
|`IsSuccess`|Success|boolean| | | | |
|`OrderItemId`|Order Product ID|reference| |18| | |

