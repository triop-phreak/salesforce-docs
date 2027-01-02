---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea98c81330bcf8e24806b9f7569f8d112d7af748002b5bc27137d412263f3614
title: Picklist Value Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_picklist_value_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_picklist_value_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1b8449de8df51f0464e1cb989a0c42e35363abd2fcfcf83beccf9ed537d77ea
products:
  - Consumer Goods
---
# Picklist Value Output

Represents a picklist option for a SingleSelect indicator.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`recordId`|String|Stores the ID of the AssessmentIndDefinedValue record.|68.0|
|`value`|String|Stores the picklist option value. This value maps to AssessmentIndDefinedValue.Value.|68.0|
|`sequenceNumber`|Integer|Indicates the display order. This value maps to AssessmentIndDefinedValue.SequenceNumber.|68.0|
|`isDefault`|Boolean|Specifies whether this is the default option. This value maps to AssessmentIndDefinedValue.IsDefault.|68.0|
|`description`|String|Provides an optional label override. This value maps to AssessmentIndDefinedValue.Description.|68.0|
|`imageName`|String|Stores the optional icon or image name. This value maps to AssessmentIndDefinedValue.ImageName.|68.0|
