---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b93de9f09d5f48b0446748bdcb0e6fe4658208a121209f154028d9371be22b6
title: Flexible Hierarchy Edit Reference Relation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-flexible-hierarchy-edit-nodes-reference-relation-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-flexible-hierarchy-edit-nodes-reference-relation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3e7f21a5e7c29ce776b530baeeb4302298df6793a8180bc1aaa796d7a32d429
products:
  - Financial Services
---

# Flexible Hierarchy Edit Reference Relation Input

Input representation of the reference relation to link a flexible hierarchy node relation to.

## JSON Example




```nolang
{
  "id": "07kxx0000004AcRAAU",
  "type": "AccountContactRelation"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`id`|String|ID of the reference relation record to associate with the flexible hierarchy node relation.|Required|68.0|
|`type`|String|API name of the object of the reference relation record.|Required|68.0|
