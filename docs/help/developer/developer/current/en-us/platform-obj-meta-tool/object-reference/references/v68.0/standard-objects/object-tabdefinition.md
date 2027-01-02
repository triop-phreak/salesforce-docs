---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51179625cfcb986ae433cde18105f1949d252e1645004135b520e71941f595ff
title: TabDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-tabdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tabdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20e68ab0eece8ea16a88eaacccff7d5a18d14a805710c8b1bc1653db0a533587
products:
  - Salesforce Platform
---
# TabDefinition

Represents a custom tab. Returns only the tabs that the current user has access to.

## Version

Introduced in API version 43.0.

## Supported Calls

`describeSObjects()`, `query()`, `search()`

## Fields

### DurableId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier for the tab. Always retrieve this value before using it, because the value isn’t guaranteed to stay the same from one release to the next. Simplify queries by using this field instead of making multiple queries.

### IsAvailableInAloha

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the tab is available in Salesforce Classic.

### IsAvailableInDesktop

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 45.0
- **Description:** Indicates whether the tab is available on desktop.

### IsAvailableInLightning

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the tab is available in Lightning Experience.

### IsAvailableInMobile

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 45.0
- **Description:** Indicates whether the tab is available in the Salesforce mobile app.

### IsCustom

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the tab is a custom tab created by admins in the org.

### Label

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The localized label corresponding to the `MasterLabel` field in the Tooling API object.

### MobileUrl

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 45.0
- **Description:** The URL that can be used to launch this tab in the Salesforce mobile app.

### Name

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The developer name of the tab.

### SobjectName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the sObject corresponding to the tab.

### Url

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The URL that can be used to launch this tab on desktop.

