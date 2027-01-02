---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43cc5582987a541d0029f347c191199374ead0c6dc052e7eb0272c4e316a6773
title: AnalyticsWorkspace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-analyticsworkspace.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticsworkspace.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08a946fef0aec21b6fe47751f4d8f8409c07f9769f9bccec2bea8ff00d036e20
products:
  - Salesforce Platform
---

# AnalyticsWorkspace

Represents a Tableau Next workspace.

## Version

Introduced in API version 62.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`, `search()`

## Special Access Rules
- To access this object, you must have Tableau Next enabled in your org and a Tableau Next permission set.

## Fields

### Description

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The description for the workspace.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The API name for the workspace.

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The supported languages for the workspace.
- **Possible values:**
  - **da** — da — Danish
  - **de** — de — German
  - **en_US** — en_US — English
  - **es** — es — Spanish
  - **es_MX** — es_MX — Spanish (Mexico)
  - **fi** — fi — Finnish
  - **fr** — fr — French
  - **it** — it — Italian
  - **ja** — ja — Japanese
  - **ko** — ko — Korean
  - **nl_NL** — nl_NL — Dutch
  - **no** — no — Norwegian
  - **pt_BR** — pt_BR — Portuguese (Brazil)
  - **ru** — ru — Russian
  - **sv** — sv — Swedish
  - **th** — th — Thai
  - **zh_CN** — zh_CN — Chinese (Simplified)
  - **zh_TW** — zh_TW — Chinese (Traditional)

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The label for the workspace.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix for the workspace.

