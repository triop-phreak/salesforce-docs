---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76c8f7c04c9e7c48bd81642dbdccc5c5a2d8a5651a7efeebc4673e930ff92b64
title: UserCustomBadgeLocalization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-usercustombadgelocalization.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-usercustombadgelocalization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1dbeeacd0516d9107c8bed96b8d1939d7c1e95b510c9324eb1f7cac9faeba871
products:
  - Salesforce Platform
---

# UserCustomBadgeLocalization

Represents the translated version of a custom badge for a user.

## Version

Introduced in API version 38.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Translation Workbench must be enabled for your org.
- Users with the “Customize Application” or “Manage Translation” permission can create or update UserCustomBadge translations.

## Fields

### Language

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The language the UserCustomBadge is translated into.
- **Possible values:**
  - **en_US** — English
  - **de** — German
  - **es** — Spanish
  - **fr** — French
  - **it** — Italian
  - **ja** — Japanese
  - **sv** — Swedish
  - **ko** — Korean
  - **zh_TW** — Chinese (Traditional)
  - **zh_CN** — Chinese (Simplified)
  - **pt_BR** — Portuguese (Brazil)
  - **nl_NL** — Dutch
  - **da** — Danish
  - **th** — Thai
  - **fi** — Finnish
  - **ru** — Russian
  - **es_MX** — Spanish (Mexico)
  - **no** — Norwegian

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the UserCustomBadge.
- **Relationship name:** Parent
- **Relationship type:** relationship

### Value

- **Type:** textarea
- **Properties:** Create, Filter, Sort, Update
- **Description:** The translated text for the UserCustomBadge. Label is **Translation Text**.

