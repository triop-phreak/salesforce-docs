---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ccea2d8bd22a0164867ddc00fb0a88cab896ca72e35bc7a85a7df9be716ddb9
title: Mobility FieldSet Object Update Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_mobility_fieldset_object_update_result.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_mobility_fieldset_object_update_result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d3522c36edbfe596f6d4ade0677cdef21b974afc3d363ce96e708e27577d328
products:
  - Consumer Goods
---
# Mobility FieldSet Object Update Result

Represents an object whose existing RetailMobilityRelevant FieldSet received an upgrade with additional fields.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`objectName`|String|Specifies the API name of the object whose FieldSet was updated.|68.0|
|`fieldsAdded`|String[]|Specifies the list of field API names that were added to the FieldSet during the upgrade.|68.0|
