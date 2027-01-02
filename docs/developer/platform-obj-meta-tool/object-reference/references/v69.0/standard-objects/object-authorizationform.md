---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd6b9766181f75083edadec4ab5f1a7437540999c6c49076baad11b2406d0697
title: AuthorizationForm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-authorizationform.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authorizationform.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a94988bb0d4854c8e0f587c951093aec7f64d0c224165d01256e9d032ddae20
products:
  - Salesforce Platform
---

# AuthorizationForm

Represents the specific version and effective dates of a form that is associated with consent, such as a privacy policy or terms and conditions.

## Version

Introduced in API version 46.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available if Data Protection and Privacy is enabled.

## Fields

### AssociatedRegulation

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 52.0

### ConsentDurationDayCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 52.0

### DefaultAuthFormTextId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Required. The ID of the default authorization form text to use if text isn’t available for a specific language.

This is a relationship field.
- **Relationship name:** DefaultAuthFormText
- **Relationship type:** relationship
- **Refers to:** [AuthorizationFormText](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authorizationformtext.html)

### EffectiveFromDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The date when the authorization form takes effect.

### EffectiveToDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The date when the authorization form is no longer in effect.

### IsSignatureRequired

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the authorization form requires a signature.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. The name of the authorization form.

### RevisionNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The revision number of the authorization form. For example, "rev1.21."

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AuthorizationFormChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 61.0.

- [AuthorizationFormHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [AuthorizationFormOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [AuthorizationFormShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

