---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa86f6874162e657e1dfd07e241b6f7ba87a7da8bb5a8446ccd92faa2cc1bceb
title: IndicatorAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-indicatorassignment.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-indicatorassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 914f4923d74bba6fbac414ac1c9bf4c858f5e967d03d97ff0a30a6122a22baef
products:
  - Energy and Utilities
---

# IndicatorAssignment

This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

The following fields are available only with the E&U Cloud Program Access permission set.

## Fields

### ProgramProductId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ProgramProduct object associated with the Indicator Assignment.
- **Relationship Name**: ProgramProduct
- **Relationship Type**: Lookup
- **Refers To**: ProgramProduct
