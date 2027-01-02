---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e704a50625c45aa51c52c1442ee4c0bddf45a6e6cd6afc73e7d547d81b0dc76c
title: SignatureTask
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-signaturetask.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-signaturetask.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16fecd42e024b591a0560a2be8d3f70df49b9012e45a322024d55221428d8938
products:
  - Consumer Goods
---

# SignatureTask

Represents the signature-related information that a visitor captures as part of a visit. This object is available in API version 50.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### Description

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Description of the signature task.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort



### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort



### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** Name of the signature task.

### ParentTaskId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** Assessment Task associated with the signature task.

This is a relationship field.

**Relationship Name:** ParentTask

**Relationship Type:** Master-Detail

**Refers To:** AssessmentTask
