---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e88a9d324e0981720c7e33551ca9878c55e1efe8a07453dc3945ba4a6513be7a
title: Assessment Entity Record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_assessment_entity_record.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_assessment_entity_record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d454926bedfe8daf59a6592f59944e364c6819ff01f8379682511b60be195f94
products:
  - Consumer Goods
---
# Assessment Entity Record

Represents a matching record for the current page.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`recordId`|String|The object record ID.|68.0|
|`isAssigned`|Boolean|True when the record is assigned to the Assessment Task Definition; false otherwise. Independent of result ordering and of any sortBy.|68.0|
|`junctionId`|String|ID of the assignment linking this record to the Assessment Task Definition. Present only when isAssigned is true (null/absent otherwise), so the assignment can be removed without a separate lookup.|68.0|
|`computedFields`|Object|Field values for the record, keyed by the requested "EntityName.FieldName" token. Includes only the fields the caller requested in the input "fields" list.|68.0|
