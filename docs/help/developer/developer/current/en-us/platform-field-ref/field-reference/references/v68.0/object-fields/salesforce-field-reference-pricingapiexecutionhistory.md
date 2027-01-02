---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2200b58b3735bf2431e5c47dd73f5822d4b70129dc08b5f3dbdff4d1bfbbb068
title: PricingApiExecutionHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-pricingapiexecutionhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-pricingapiexecutionhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d06e58a4643ffe31559b3491fd36dfdfbb41b50bc3e232839013e4b648e5be59
products:
  - Salesforce Platform
---

# PricingApiExecutionHistory

History for tracked fields of PricingApiExecution.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Pricing API Execution History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PricingApiExecutionId`|API Execution Call ID|reference| |18| | |

