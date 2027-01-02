---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ab76584a1ed76a423cf707afe59c251351d579a87316f66c0513c50d94a8705
title: Flexible Hierarchy Relation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-flexible-hierarchy-relation-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-flexible-hierarchy-relation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a75b34f8939e974db848ba5955903186ed63bf3637095e950222b2fc157cd62
products:
  - Financial Services
---

# Flexible Hierarchy Relation Input

Input representation for a relation to add between the nodes of a flexible hierarchy.

## JSON Example




```nolang
{
  "relationId": "07kxx0000004AcRAAU",
  "relatedRecordObject": "AccountContactRelation",
  "predecessorId": "001xx000003GZ10AAG",
  "successorId": "003xx000004TmiQAAS"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`predecessorId`|String|ID of the reference record of the parent flexible hierarchy node.|Required|68.0|
|`relatedRecordObject`|String|API name of the object of the record specified in `relationId`. To create a plain structural parent-child relation, don't specify `relationId` and `relatedRecordObject`.|Required if `relationId` is specified.|68.0|
|`relationId`|String|ID of a separate record, such as an AccountAccountRelation record, that provides additional business context for the parent-child link. This value isn't the ID of the link itself. To create a plain structural parent-child relation, don't specify `relationId` and `relatedRecordObject`.|Required if `relatedRecordObject` is specified.|68.0|
|`successorId`|String|ID of the reference record of the child flexible hierarchy node.|Required|68.0|
