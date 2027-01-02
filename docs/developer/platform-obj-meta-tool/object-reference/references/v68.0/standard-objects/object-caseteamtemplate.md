---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b2e26cba3cc8b738d062bcd77182a7c03eb65ba87edeb0e0001f7ea7320f446
title: CaseTeamTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-caseteamtemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-caseteamtemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59538612558355700f4149fd62df6e5046c293d2404500dd3b5bae0c3670260d
products:
  - Salesforce Platform
---

# CaseTeamTemplate

Represents a predefined case team, which is a group of users that helps resolve a case.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- As of Spring ’20 and later, only users with read access to the Case object can access this object.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** A text description of the predefined case team.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the predefined case team.

