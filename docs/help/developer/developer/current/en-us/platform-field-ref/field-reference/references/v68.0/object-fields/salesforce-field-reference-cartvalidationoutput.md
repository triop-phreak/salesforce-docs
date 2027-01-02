---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbc5866c5ecf86958175e8583a4fa529cd734fd16108f6ba79fc29d7268b087d
title: CartValidationOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-cartvalidationoutput.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-cartvalidationoutput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a7d978a267bdbb1b9947762174a8e54acd22b31c248b1d17ea1da3c10530ed5
products:
  - Salesforce Platform
---

# CartValidationOutput

Associate errors to cart entities, such as cart line items, delivery groups, and the like, in a store built with B2B Commerce or D2C Commerce. An example error is “Out of stock.” Available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CartValidationOutput](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cartvalidationoutput.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BackgroundOperationId`|Background Operation ID|reference| |18| | |
|`CartId`|Cart ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Cart Message ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsDismissed`|Is Dismissed|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Level`|Level|picklist| |255| | |
|`Message`|Message|string| |255| | |
|`Name`|Cart Validation Output|string| |255| | |
|`RelatedEntityId`|Cart Delivery Group ID or Cart Item ID or Web Cart ID|reference| |18| | |
|`RelatedEntityPrefix`|Related Entity Prefix|string| |3| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |

