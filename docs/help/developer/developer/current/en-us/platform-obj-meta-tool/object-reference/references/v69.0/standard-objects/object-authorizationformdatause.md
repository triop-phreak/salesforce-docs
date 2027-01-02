---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6250ab97f93097a8e7dd5c822614a8ea1462eccc928767426d4a6f46ab6d7227
title: AuthorizationFormDataUse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-authorizationformdatause.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authorizationformdatause.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95051622218727a982f0c2ea2e196958b52cd899e0a72c154297eb6aa51bc82a
products:
  - Salesforce Platform
---

# AuthorizationFormDataUse

Represents the data use consented to in an authorization form.

## Version

Introduced in API version 46.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available if Data Protection and Privacy is enabled.

## Fields

### AuthorizationFormId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The ID of the associated authorization form record.

This is a relationship field.
- **Relationship name:** AuthorizationForm
- **Relationship type:** relationship
- **Refers to:** [AuthorizationForm](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authorizationform.html)

### DataUsePurposeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. Identifies the data use purpose record associated with the authorization form.

This is a relationship field.
- **Relationship name:** DataUsePurpose
- **Relationship type:** relationship
- **Refers to:** [DataUsePurpose](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datausepurpose.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. The name of the authorization form data use.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AuthorizationFormDataUseChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

- [AuthorizationFormDataUseHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [AuthorizationFormDataUseOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [AuthorizationFormDataUseShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

