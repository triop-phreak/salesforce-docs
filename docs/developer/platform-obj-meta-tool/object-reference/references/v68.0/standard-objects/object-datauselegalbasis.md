---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1234a22eedf3c2053b350b754782ae5d62ba0ab1d7fff7281779cf41a47b730
title: DataUseLegalBasis
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-datauselegalbasis.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datauselegalbasis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c290a97078baab2efd511585a2830d8b39987209d45fb37d0472b613601322a
products:
  - Salesforce Platform
---
# DataUseLegalBasis

Represents the legal basis for contacting a customer, such as billing or contract.

## Version

Introduced in API version 45.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available if Data Protection and Privacy is enabled.

## Fields

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Description of the data use legal basis.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Specifies a name for the legal basis. For example, “billing” or “contract”.

### Source

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Indicates the source of the legal basis. For example, the URL of a contract.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DataUseLegalBasisChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

- [DataUseLegalBasisHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [DataUseLegalBasisOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [DataUseLegalBasisShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

