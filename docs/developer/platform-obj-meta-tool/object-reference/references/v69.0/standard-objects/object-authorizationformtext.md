---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 770274932aa075da76896521a0fc09316a48f817139dc1b68beb37814beef5ee
title: AuthorizationFormText
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-authorizationformtext.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authorizationformtext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a995c98ba2bda69a01c4a07cd91be9cfe531c135839328c21d4e976209cebf4
products:
  - Salesforce Platform
---

# AuthorizationFormText

Represents an authorization form’s text and language settings.

## Version

Introduced in API version 46.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available if Data Protection and Privacy is enabled.

## Fields

### AuthorizationFormId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. The ID of the associated authorization form record.

This is a relationship field.
- **Relationship name:** AuthorizationForm
- **Relationship type:** masterdetail
- **Refers to:** [AuthorizationForm](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authorizationform.html)

### ContentDocumentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 47.0
- **Description:** The ID of the ContentDocument that provides the authorization form’s text.

This is a relationship field.
- **Relationship name:** ContentDocument
- **Relationship type:** relationship
- **Refers to:** [ContentDocument](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentdocument.html)

### DetailAuthorizationFormText

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 59.0
- **Description:** A detailed version of the authorization form.

### FullAuthorizationFormUrl

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The URL where the full text of the authorization form is located.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 52.0
- **Default value:** false

### IsReadOnly

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 52.0
- **Default value:** false

### LastActivationDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 52.0

### Locale

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The combined language and locale ISO code that control the language of the authorization form text. `Locale` and `LocaleSelection` have the same function.

  **note:** `Locale` can contain custom values not included in the picklist if added before version 47.0.

### LocaleSelection

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 47.0
- **Description:** The combined language and locale ISO code that control the language of the authorization form text. `Locale` and `LocaleSelection` have the same function.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. The name of the authorization form text.

### SummaryAuthFormText

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A shortened version of the authorization form that is displayed to the user.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AuthorizationFormTextChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 61.0.

- [AuthorizationFormTextHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

