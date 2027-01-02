---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 772e61dc1cd2436a5112080fae0d4ceb56885fff000fa241eb26c74dcff7cab0
title: LightningExperienceTheme
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-lightningexperiencetheme.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lightningexperiencetheme.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c5f6da04aeed3b14cf35f5da9b2778ed0cd6997de62e8733934b5d628eefbf3
products:
  - Salesforce Platform
---
# LightningExperienceTheme

Represents information for a theme in Lightning Experience.

## Version

Introduced in API version 42.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### DefaultBrandingSetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the default branding set.

This is a relationship field.
- **Relationship name:** DefaultBrandingSet
- **Relationship type:** relationship
- **Refers to:** [BrandingSet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-brandingset.html)

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The description of the theme. Limit: 1,000 characters.

### DesignSystemVersion

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 64.0

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the theme in the API. This name can contain only underscores and alphanumeric characters and must be unique in your organization. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. The label corresponds to the theme name in the user interface. Limit: 70 characters.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### IsDarkModeEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 65.0

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Required. Language of the label.
- **Possible values:**
  - **da** — da
  - **de** — de
  - **en_US** — en_US
  - **es** — es
  - **es_MX** — es_MX — Mexico)
  - **fi** — fi
  - **fr** — fr
  - **it** — it
  - **ja** — ja
  - **ko** — ko
  - **nl_NL** — nl_NL
  - **no** — no
  - **pt_BR** — pt_BR
  - **ru** — ru
  - **sv** — sv
  - **th** — th
  - **zh_CN** — zh_CN — Simplified)
  - **zh_TW** — zh_TW — Traditional)

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The name of the theme. Specify up to 70 characters.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### ShouldOverrideLoadingImage

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether a custom image overrides the Salesforce loading image (`true`) or not (`false`).

