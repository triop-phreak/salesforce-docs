---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 648eeb943378e3eb5a6997cbb7b442916cd5f6bc5118b33c3b609ee1fef7c657
title: AnalyticsWorkspace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-analyticsworkspace.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticsworkspace.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8998529a686d5de0d7f0316cb2f823de1ee07dda353f019872ce53da3a11497e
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

