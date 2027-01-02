---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd92078c919637afb3e60337e48f735ceccf59139c1a12e858d4ad9a19ad1f12
title: ConnectApi.ChangeItemFeeTaxInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-change-item-fee-tax.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-change-item-fee-tax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f17188936eb76b10b228979be0fb6a4225a31d44a5f918ef6c384e3531877301
products:
  - Salesforce Platform
---

# ConnectApi.ChangeItemFeeTaxInputRepresentation

Input representation of taxes associated with a change item fee.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`amount`|Double|Tax amount of the change item fee.|Required|63.0|
|`description`|String|Description of the change item fee.|Required|63.0|
|`rate`|Double|Tax rate for the change item fee.|Required|63.0|
|`taxEffectiveDate`|String|Effective date for the tax.|Required|63.0|
|`type`|String|Describes how the fee amount is calculated. Valid values are:<ul><li>`Actual`</li><li>`Estimated`</li></ul>|Required|63.0|

