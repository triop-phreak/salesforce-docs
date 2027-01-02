---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc87112a6437280a1e6d7832e57e353843d9425782577a204af3579a64009fec
title: SourceMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-sourcemember.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-sourcemember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7763deb0b68b5fed6c69ebddaed6340b925d6563c01a670e9f9d2190f4db2db3
products:
  - Salesforce Platform
---
# SourceMember

Reserved for internal use. Do not use this object. Accuracy of results isn’t guaranteed.

## Version

Introduced in API version 39.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### ChangedBy

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 47.0

### IsNameObsolete

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### IsNewMember

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 50.0
- **Default value:** false

### MemberIdOrName

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### MemberName

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update

### MemberType

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, idLookup, Sort, Update

### RevisionCounter

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 47.0

### RevisionNum

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

