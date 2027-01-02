---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d338e97800460065814e2998e4be1f7c3c2d4ec8ef8d4db92d0b3223ce559afa
title: BusinessLimitTracker
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-businesslimittracker.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-businesslimittracker.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83431748be15094a3251dcd58121778daba0fa13f139a836320741a9852c6e9f
products:
  - Salesforce Platform
---

# BusinessLimitTracker

Represents a specific business limit instance that tracks the current usage. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see BusinessLimitTracker in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BusinessLimitSpecificationId`|Business Limit Specification ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Business Limit Tracker ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LimitKey`|Limit Key|string| |255| | |
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UsageValue`|Usage Value|int|9| | | |

