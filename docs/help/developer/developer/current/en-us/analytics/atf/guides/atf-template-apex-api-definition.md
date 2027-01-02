---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9cc7c97893d7ffb38842a640dd2977233569b5f89cc150bb44c800eea149685
title: Definition Apex Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/atf-template-apex-api-definition.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-definition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6cae38c0a62a8e088e37897db3710d05a0e0c0dbdea2d4de1fa3a205cfb4226
products:
  - CRM Analytics
---
# Definition Apex Reference

Supporting definition classes provide additional configuration for layouts, pages, and items. Use these to add headers, guidance panels, navigation, and resource references.

## `AppFramework.HeaderDefinition`

**Description:** Represents a template page header.

**Available in:** v67.0

### Constructors

#### `HeaderDefinition()`

```java
global HeaderDefinition()
```

**Description:** Creates a new header definition.

#### `HeaderDefinition(String)`

```java
global HeaderDefinition(String text)
```

**Description:** Creates a new header definition with the specified text.

**Parameters:**
- `text` - The header text

#### `HeaderDefinition(HeaderDefinition)`

```java
global HeaderDefinition(HeaderDefinition other)
```

**Description:** Copy constructor. Creates a new header definition that is a clone of another.

**Parameters:**
- `other` - The header definition to copy

### Properties

#### `text`

```java
global String text
```

**Description:** The header text.

#### `description`

```java
global String description
```

**Description:** The header description text.

---

## `AppFramework.GuidancePanelDefinition`

**Description:** Represents a template guidance panel.

**Available in:** v67.0

### Constructors

#### `GuidancePanelDefinition()`

```java
global GuidancePanelDefinition()
```

**Description:** Creates a new guidance panel definition.

#### `GuidancePanelDefinition(String)`

```java
global GuidancePanelDefinition(String title)
```

**Description:** Creates a new guidance panel definition with the specified title.

**Parameters:**
- `title` - The panel title

#### `GuidancePanelDefinition(GuidancePanelDefinition)`

```java
global GuidancePanelDefinition(GuidancePanelDefinition other)
```

**Description:** Copy constructor. Creates a new guidance panel definition that is a clone of another.

**Parameters:**
- `other` - The guidance panel definition to copy

### Properties

#### `title`

```java
global String title
```

**Description:** The guidance panel title.

#### `backgroundImage`

```java
global AppFramework.NamespacedReference backgroundImage
```

**Type:** [`AppFramework.NamespacedReference`](#appframeworknamespacedreference)

**Description:** The background image reference. If set, this can be modified in-place or set to replace the
reference.

#### `items`

```java
global List<AppFramework.PanelItemDefinition> items
```

**Type:** [`AppFramework.PanelItemDefinition`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-panel-item.md#appframeworkpanelitemdefinition)

**Description:** The list of items in this guidance panel.

**Note:** The getter returns a copy of the items list. If you modify the returned list, you must set it back using
the setter for changes to take effect.

### Methods

#### `addItem`

```java
global void addItem(AppFramework.PanelItemDefinition item)
```

**Description:** Adds an item to this guidance panel.

**Parameters:**
- `item` - The panel item to add

---

## `AppFramework.NavigationPanelDefinition` 

**Description:** Represents the definition for the navigation panel in the template wizard.

**Available in:** v67.0

### Constructors

#### `NavigationPanelDefinition()`

```java
global NavigationPanelDefinition()
```

**Description:** Creates a new navigation panel definition.

#### `NavigationPanelDefinition(String)`

```java
global NavigationPanelDefinition(String title)
```

**Description:** Creates a new navigation panel definition with the specified title.

**Parameters:**
- `title` - The panel title

#### `NavigationPanelDefinition(NavigationPanelDefinition)`

```java
global NavigationPanelDefinition(NavigationPanelDefinition other)
```

**Description:** Copy constructor. Creates a new navigation panel definition that is a clone of another.

**Parameters:**
- `other` - The navigation panel definition to copy

### Properties

#### `title`

```java
global String title
```

**Description:** The navigation panel title.

---

## `AppFramework.PageNavigationInfoDefinition`

**Description:** Represents the template page navigation information.

**Available in:** v67.0

### Constructors

#### `PageNavigationInfoDefinition()`

```java
global PageNavigationInfoDefinition()
```

**Description:** Creates a new page navigation info definition.

#### `PageNavigationInfoDefinition(PageNavigationInfoDefinition)`

```java
global PageNavigationInfoDefinition(PageNavigationInfoDefinition other)
```

**Description:** Copy constructor. Creates a new page navigation info definition that is a clone of another.

**Parameters:**
- `other` - The page navigation info definition to copy

### Properties

#### `label`

```java
global String label
```

**Description:** The navigation label for this page.

#### `parentLabel`

```java
global String parentLabel
```

**Description:** The parent navigation label.

---

## `AppFramework.AppDetailsDefinition` 

**Description:** Represents the template app details information.

**Available in:** v67.0

### Constructors

#### `AppDetailsDefinition()`

```java
global AppDetailsDefinition()
```

**Description:** Creates a new app details definition.

#### `AppDetailsDefinition(AppDetailsDefinition)`

```java
global AppDetailsDefinition(AppDetailsDefinition other)
```

**Description:** Copy constructor. Creates a new app details definition that is a clone of another.

**Parameters:**
- `other` - The app details definition to copy

### Properties

#### `navigation`

```java
global AppFramework.PageNavigationInfoDefinition navigation
```

**Type:** [`AppFramework.PageNavigationInfoDefinition`](#appframeworkpagenavigationinfodefinition)

**Description:** The navigation panel information. If set, this can be modified in-place or set to replace the
information.

---

## `AppFramework.NamespacedReference` 

**Description:** Represents a namespaced reference to a resource, such as an image or a component.

**Available in:** v67.0

### Constructors

#### `NamespacedReference()`

```java
global NamespacedReference()
```

**Description:** Creates a new namespaced reference.

#### `NamespacedReference(String)`

```java
global NamespacedReference(String name)
```

**Description:** Creates a new namespaced reference with the specified name.

**Parameters:**
- `name` - The resource name

#### `NamespacedReference(String, String)`

```java
global NamespacedReference(String namespace, String name)
```

**Description:** Creates a new namespaced reference with the specified namespace and name.

**Parameters:**
- `namespace` - The namespace
- `name` - The resource name

#### `NamespacedReference(NamespacedReference)`

```java
global NamespacedReference(NamespacedReference other)
```

**Description:** Copy constructor. Creates a new namespaced reference that is a clone of another.

**Parameters:**
- `other` - The namespaced reference to copy

### Properties

#### `namespace`

```java
global String namespace
```

**Description:** The namespace of the resource.

#### `name`

```java
global String name
```

**Description:** The name of the resource.

---

## `AppFramework.SizeLimit` 

**Description:** Represents the template array variable type size limit.

**Available in:** v67.0

### Constructors

#### `SizeLimit()`

```java
global SizeLimit()
```

**Description:** Creates a new size limit with default values.

#### `SizeLimit(Integer, Integer)`

```java
global SizeLimit(Integer min, Integer max)
```

**Description:** Creates a new size limit with the specified min and max values.

**Parameters:**
- `min` - The minimum size (null for default)
- `max` - The maximum size (null for default)

#### `SizeLimit(SizeLimit)`

```java
global SizeLimit(SizeLimit other)
```

**Description:** Copy constructor. Creates a new size limit that is a clone of another.

**Parameters:**
- `other` - The size limit to copy

### Properties

#### `min`

```java
global Integer min
```

**Description:** The minimum array size.

#### `max`

```java
global Integer max
```

**Description:** The maximum array size.

## See Also
- [Template Configuration Modifier Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api.md)
- [Variable Types Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-variable-types.md)
- [Layout Definition Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-layout-definition.md)
- [Page Layout Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-page-layout.md)
- [Panel and Items Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-panel-item.md)
