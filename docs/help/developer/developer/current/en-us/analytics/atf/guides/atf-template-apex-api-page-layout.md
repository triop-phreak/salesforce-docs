---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68285b7da370fc91ca302839b6eb7fb458eeb315c025e42a0da244d2a2c57ba5
title: Page Layout Apex Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/atf-template-apex-api-page-layout.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-page-layout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4718136972004eda6aec140fefeb482bcd1a7fff5c338c0f2e910ee2a7bb2b71
products:
  - CRM Analytics
---
# Page Layout Apex Reference

Page layout classes structure how configuration UI is presented to users. Pages organize configuration into logical steps, and each page can be tailored to different phases of the configuration process.

## `AppFramework.PageLayoutDefinition`

**Description:** Abstract base class for template layout pages.

**Available in:** v67.0

### Enums

#### `AppFramework.PageLayoutDefinition.PageType`

```java
global enum PageType {
    Configuration,
    Validation
}
```

**Description:** The type of page layout.

**Values:**
- `Configuration` - A configuration page with layout and items
- `Validation` - A validation page that displays validation results

### Properties

#### `type`

```java
global PageType type
```

**Type:** `AppFramework.PageLayoutDefinition.PageType`

**Description:** The page type. This property is read-only.

#### `title`

```java
global String title
```

**Description:** The title of the page.

#### `condition`

```java
global String condition
```

**Description:** A condition expression that determines if this page should be displayed.

#### `helpUrl`

```java
global String helpUrl
```

**Description:** URL to help documentation for this page.

#### `backgroundImage`

```java
global AppFramework.NamespacedReference backgroundImage
```

**Type:** [`AppFramework.NamespacedReference`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-definition.md#appframeworknamespacedreference)

**Description:** The background image information. If set, this can be modified in-place or set to replace the
information.

#### `guidancePanel`

```java
global AppFramework.GuidancePanelDefinition guidancePanel
```

**Type:** [`AppFramework.GuidancePanelDefinition`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-definition.md#appframeworkguidancepaneldefinition)

**Description:** The guidance panel information. If set, this can be modified in-place or set to replace the
information.

#### `navigation`

```java
global AppFramework.PageNavigationInfoDefinition navigation
```

**Type:** [`AppFramework.PageNavigationInfoDefinition`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-definition.md#appframeworkpagenavigationinfodefinition)

**Description:** The navigation panel information. If set, this can be modified in-place or set to replace the
information.

---

## `AppFramework.ConfigurationPageLayoutDefinition`

**Description:** Represents a template configuration layout page. Extends [`AppFramework.PageLayoutDefinition`](#appframeworkpagelayoutdefinition).

**Available in:** v67.0

### Constructors

#### `ConfigurationPageLayoutDefinition()`

```java
global ConfigurationPageLayoutDefinition()
```

**Description:** Creates a new configuration page layout definition.

#### `ConfigurationPageLayoutDefinition(String)`

```java
global ConfigurationPageLayoutDefinition(String title)
```

**Description:** Creates a new configuration page layout definition with the specified title.

**Parameters:**
- `title` - The page title

#### `ConfigurationPageLayoutDefinition(String, AppFramework.LayoutDefinition)`

```java
global ConfigurationPageLayoutDefinition(String title, AppFramework.LayoutDefinition layout)
```

**Description:** Creates a new configuration page layout definition with the specified title and layout.

**Parameters:**
- `title` - The page title
- `layout` - The page layout

#### `ConfigurationPageLayoutDefinition(ConfigurationPageLayoutDefinition)`

```java
global ConfigurationPageLayoutDefinition(ConfigurationPageLayoutDefinition other)
```

**Description:** Copy constructor. Creates a new configuration page layout definition that is a clone of another.

**Parameters:**
- `other` - The configuration page layout definition to copy

### Properties

#### `layout`

```java
global AppFramework.LayoutDefinition layout
```

**Type:** [`AppFramework.LayoutDefinition`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-layout-definition.md#appframeworklayoutdefinition)

**Description:** The layout for this configuration page. If set, this can be modified in-place or set to replace the
full layout.

---

## `AppFramework.ValidationPageLayoutDefinition`

**Description:** Represents a template validation layout page. Extends [`AppFramework.PageLayoutDefinition`](#appframeworkpagelayoutdefinition).

**Available in:** v67.0

### Constructors

#### `ValidationPageLayoutDefinition()`

```java
global ValidationPageLayoutDefinition()
```

**Description:** Creates a new validation page layout definition.

#### `ValidationPageLayoutDefinition(String)`

```java
global ValidationPageLayoutDefinition(String title)
```

**Description:** Creates a new validation page layout definition with the specified title.

**Parameters:**
- `title` - The page title

#### `ValidationPageLayoutDefinition(ValidationPageLayoutDefinition)`

```java
global ValidationPageLayoutDefinition(ValidationPageLayoutDefinition other)
```

**Description:** Copy constructor. Creates a new validation page layout definition that is a clone of another.

**Parameters:**
- `other` - The validation page layout definition to copy

### Properties

#### `chainName`

```java
global String chainName
```

**Available in:** v69.0

**Description:** The name of the `OrgReadiness` chain to run. If not specified or `null`, the default readiness chain will be
used.

#### `header`

```java
global AppFramework.HeaderDefinition header
```

**Type:** [`AppFramework.HeaderDefinition`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-definition.md#appframeworkheaderdefinition)

**Description:** The header for the page. If set, this can be modified in-place or set to replace the full details.

#### `groups`

```java
global List<ValidationGroup> groups
```

**Description:** The list of validation groups that organize validation results.

**Note:** The getter returns a copy of the groups list. If you modify the returned list, you must set it back using
the setter for changes to take effect.

### Methods

#### `addGroup`

```java
global void addGroup(ValidationGroup validationGroup)
```

**Description:** Adds a validation group to the page.

**Parameters:**
- `validationGroup` - The validation group to add

### Nested Classes

#### `ValidationGroup`

**Description:** Represents a group of validation items on a validation page.

**Constructors:**

- `ValidationGroup()` - Creates a new validation group
- `ValidationGroup(String text)` - Creates a new validation group with the specified text
- `ValidationGroup(ValidationGroup other)` - Copy constructor

**Properties:**

- `global String text` - The display text for this validation group
- `global Boolean includeUnmatched` - Whether to include unmatched validation items in this group
- `global List<String> tags` - List of tags used to match validation items to this group (getter returns a copy)

**Methods:**

- `global void addTag(String tag)` - Adds a tag to the group

## See Also
- [Template Configuration Modifier Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api.md)
- [Variable Types Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-variable-types.md)
- [Layout Definition Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-layout-definition.md)
- [Panel and Items Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-panel-item.md)
- [Definition Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-definition.md)
