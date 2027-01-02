---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62ff1425530806152f832aae97f45148ffd4693aca0a01281cdd418360d5ac66
title: Visitor Attributes Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/retail-api/requests/connect-requests-visitor-attribute.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-visitor-attribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 085403ecefb0ef062f16aa2a8af2e8d183b0669191df9d892cf57ec8053b90c9
products:
  - Life Sciences
---

# Visitor Attributes Input

Input representation of the visitor attributes. For example, for a medical device visit, visitor can be the sales representative and the clinical specialist.

## JSON Example


```nolang

"visitor": [
  {
    "user": "005xx000001X7fNAAS",
    "primaryVisitor": true
  }
]
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`primary`|Boolean|Indicates whether a service resource is the primary resource (`true`) or not (`false`) for a visit.|Required|55.0|
|`user`|String|ID of the assigned service resource.|Required|55.0|

