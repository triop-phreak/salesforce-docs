---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff1e3aeacfddfccd06057f0ef4c2dc7086ede9a9a4b27800e95d9e865960ac74
title: CmplEvidArtifactCollRun
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-cmplevidartifactcollrun.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cmplevidartifactcollrun.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69356213a3a312365b1e7eee68a749e51e745694b98fc629f08e39e6f7324092
products:
  - Salesforce Platform
---

# CmplEvidArtifactCollRun

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CmplEvidArtCollRunId

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

### CollectionRunFileRef

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ComplianceEvidenceArtifactId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** ComplianceEvidenceArtifact
- **Relationship type:** masterdetail
- **Refers to:** ComplianceEvidenceArtifact

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ErrorMessage

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### FlowApiName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update

### FlowInterviewGuid

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### IsArtifactFileAttached

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### JobRuntime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### NextScheduledRuntime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CmplEvidArtifactCollRunHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

