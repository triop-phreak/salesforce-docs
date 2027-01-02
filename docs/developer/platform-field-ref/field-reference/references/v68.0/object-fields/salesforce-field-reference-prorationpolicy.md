---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6b1262cef72b034e56ab35e5513e9fea75a489edd208fa2ff6712b495bf0d9e
title: ProrationPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-prorationpolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-prorationpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef8d37c6ed19ed1385a69f3eb88b4f76dd1d9135d172d09aade99f2095bb61a9
products:
  - Salesforce Platform
---

# ProrationPolicy

Defines how the price of a subscription is divided into time periods and how the price is calculated for each time period. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ProrationPolicy](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_prorationpolicy.htm) in the *Object Reference for the Salesforce Platform* and *Salesforce Pricing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ArePartialPeriodsAllowed`|Allow partial proration periods|boolean| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Proration Policy ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Proration Policy Name|string| |255| | |
|`ProrationPolicyType`|Proration Policy Type|picklist| |255| | |
|`RemainderStrategy`|Remainder Strategy|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

