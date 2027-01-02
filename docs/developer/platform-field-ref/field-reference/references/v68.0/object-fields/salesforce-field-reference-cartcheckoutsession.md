---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4824b5d630f3631f603ce8b7d855ed0b64d3d643568f28c0f1d9fc150673b525
title: CartCheckoutSession
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-cartcheckoutsession.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-cartcheckoutsession.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16197da59e25c1925a30e25bb4d3061a454b8fba4926bb1598826b08ea084a21
products:
  - Salesforce Platform
---

# CartCheckoutSession

Represents a checkout session used in Lightning B2B Commerce checkout. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CartCheckoutSession](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cartcheckoutsession.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BackgroundOperationId`|Background Operation ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Cart Checkout Session ID|id| |18| | |
|`IsArchived`|Is Archived|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsError`|Is Error|boolean| | | | |
|`IsProcessing`|Is Processing|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`NextState`|Next State|string| |30| | |
|`OrderId`|Order ID|reference| |18| | |
|`OrderReferenceNumber`|Order Reference Number|string| |36| | |
|`State`|State|string| |30| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`WebCartId`|Cart ID|reference| |18| | |

