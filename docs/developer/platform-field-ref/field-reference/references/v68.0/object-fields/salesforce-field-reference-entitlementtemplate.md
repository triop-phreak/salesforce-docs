---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a219137089fbe75a306ceeabf85c77959e4dbdf146159e9f2d2b2b55d0d2503f
title: EntitlementTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-entitlementtemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-entitlementtemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d58a2e5e4f3498f4f10d79bc8c48e66f4071a1b04d0398081d92ca0bc34c959
products:
  - Salesforce Platform
---

# EntitlementTemplate

Represents predefined terms of customer support for a product (Product2). This object is available in API version 18.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [EntitlementTemplate](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_entitlementtemplate.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BusinessHoursId`|Business Hours ID|reference| |18| | |
|`CasesPerEntitlement`|Cases Per Entitlement|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Entitlement Template ID|id| |18| | |
|`IsPerIncident`|Per Incident|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Entitlement Template Name|string| |120| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SlaProcessId`|Entitlement Process ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Term`|Term (Days)|int|9| | | |
|`Type`|Type|picklist| |255| | |

