---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b72caf2dc77231ca92bbc9878dbdcebe6cc9f639d9d22fe25a4eb73a726cf211
title: Party Role Relation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-party-role-relation.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-party-role-relation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd8a9921675db351666de3469c0cb46ec3b9fe76447aad90309077d71ac3e044
products:
  - Consumer Goods
---
# Party Role Relation

This object contains only new fields. No fields carry over from the Base Data Model.

## New fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`RoleRelationshipType`|Stores the role of the relation, such as bill-to, delivery recipient, broker, or trade organization. Picks the right relations on customer screens and in searches.|Yes|
