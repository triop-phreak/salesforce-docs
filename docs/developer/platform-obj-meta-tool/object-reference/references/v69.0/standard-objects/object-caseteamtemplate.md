---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5058203b366756c27a317b94c4527ea0878cc840d22aa7b7f6d643a4aed0ebc
title: CaseTeamTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-caseteamtemplate.md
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

