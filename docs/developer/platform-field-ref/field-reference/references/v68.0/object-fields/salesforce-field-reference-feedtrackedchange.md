---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9598bd43b04e2d45e5877f0b4b7e5f7dbd21dc68267a8c27e167dfa2053b23a
title: FeedTrackedChange
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-feedtrackedchange.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-feedtrackedchange.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 876176e7bf8954d655d6fa99c56ab5daf4c556ce4d1eb9a10bfa17a914e898c2
products:
  - Salesforce Platform
---

# FeedTrackedChange

Represents an individual field change or set of field changes. A FeedTrackedChange is a child object of a record feed, such as AccountFeed. This object is available in API version 18.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FeedTrackedChange](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_feedtrackedchange.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`FeedItemId`|Feed Item ID|reference| |18| | |
|`FieldName`|Field|string| |120| | |
|`Id`|Feed Tracked Change ID|id| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldCurrencyIsoCode`|Old Currency ISO Code|string| |3| | |
|`OldValue`|Old Value|anyType| |255| | |

