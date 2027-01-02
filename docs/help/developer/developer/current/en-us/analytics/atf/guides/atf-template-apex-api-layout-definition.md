---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f497b8216004e3678d5529e2015279a9168eaff42e6cb48e0bef9932e1a55314
title: Layout Definition Apex Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/atf-template-apex-api-layout-definition.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-layout-definition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 756adb80a137855bc1984665a81da04a98c85ffc45c23030a0c19fbec9fb6eba
products:
  - CRM Analytics
---
# Layout Definition Apex Reference

Layout definitions control the visual structure of configuration pages. Choose a layout type, single column, two columns, or custom component, to organize your page items effectively.

## `AppFramework.LayoutDefinition`

**Description:** An abstract base class for a configuration page's layout.

**Available in:** v67.0

### Enums

#### `AppFramework.LayoutDefinition.LayoutType`

```java
global enum LayoutType {
    Component,
    SingleColumn,
    TwoColumn
}
```

**Description:** The type of layout.

**Values:**
- `Component` - A custom component layout
- `SingleColumn` - A single column layout with a center panel
- `TwoColumn` - A two column layout with left and right panels

### Properties

#### `type`

```java
global LayoutType type
```

**Type:** `AppFramework.LayoutDefinition.LayoutType`

**Description:** The layout type. This property is read-only.

#### `header`

```java
global AppFramework.HeaderDefinition header
```

**Type:** [`AppFramework.HeaderDefinition`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-definition.md#appframeworkheaderdefinition)

**Description:** The header for the layout. If set, this can be modified in-place or set to replace the full details.

---

## `AppFramework.SingleColumnLayoutDefinition`

**Description:** Represents a single column layout. Extends [`AppFramework.LayoutDefinition`](#appframeworklayoutdefinition).

**Available in:** v67.0

### Constructors

#### `SingleColumnLayoutDefinition()`

```java
global SingleColumnLayoutDefinition()
```

**Description:** Creates a new single column layout definition.

#### `SingleColumnLayoutDefinition(AppFramework.PanelDefinition)`

```java
global SingleColumnLayoutDefinition(AppFramework.PanelDefinition center)
```

**Description:** Creates a new single column layout definition with the specified center panel.

**Parameters:**
- `center` - The center panel

#### `SingleColumnLayoutDefinition(SingleColumnLayoutDefinition)`

```java
global SingleColumnLayoutDefinition(SingleColumnLayoutDefinition other)
```

**Description:** Copy constructor. Creates a new single column layout definition that is a clone of another.

**Parameters:**
- `other` - The single column layout definition to copy

### Properties

#### `center`

```java
global AppFramework.PanelDefinition center
```

**Type:** `AppFramework.PanelDefinition`

**Description:** The center panel for this layout. If set, this can be modified in-place or set to replace the full
details.

---

## `AppFramework.TwoColumnLayoutDefinition`

**Description:** Represents a two column layout. Extends [`AppFramework.LayoutDefinition`](#appframeworklayoutdefinition).

**Available in:** v67.0

### Constructors

#### `TwoColumnLayoutDefinition()`

```java
global TwoColumnLayoutDefinition()
```

**Description:** Creates a new two column layout definition.

#### `TwoColumnLayoutDefinition(AppFramework.PanelDefinition, AppFramework.PanelDefinition)`

```java
global TwoColumnLayoutDefinition(AppFramework.PanelDefinition left, AppFramework.PanelDefinition right)
```

**Description:** Creates a new two column layout definition with the specified left and right panels.

**Parameters:**
- `left` - The left panel
- `right` - The right panel

#### `TwoColumnLayoutDefinition(TwoColumnLayoutDefinition)`

```java
global TwoColumnLayoutDefinition(TwoColumnLayoutDefinition other)
```

**Description:** Copy constructor. Creates a new two column layout definition that is a clone of another.

**Parameters:**
- `other` - The two column layout definition to copy

### Properties

#### `left`

```java
global AppFramework.PanelDefinition left
```

**Type:** [`AppFramework.PanelDefinition`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-panel-item.md#appframeworkpanelitemdefinition)

**Description:** The left panel for this layout. If set, this can be modified in-place or set to replace the full
details.

#### `right`

```java
global AppFramework.PanelDefinition right
```

**Type:** [`AppFramework.PanelDefinition`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-panel-item.md#appframeworkpanelitemdefinition)

**Description:** The right panel for this layout. If set, this can be modified in-place or set to replace the full
details.

---

## `AppFramework.ComponentLayoutDefinition`

**Description:** Represents a custom component layout. Extends [`AppFramework.LayoutDefinition`](#appframeworklayoutdefinition).

**Available in:** v67.0

### Constructors

#### `ComponentLayoutDefinition()`

```java
global ComponentLayoutDefinition()
```

**Description:** Creates a new component layout definition.

#### `ComponentLayoutDefinition(String)`

```java
global ComponentLayoutDefinition(String module)
```

**Description:** Creates a new component layout definition with the specified module.

**Parameters:**
- `module` - The component module name

#### ComponentLayoutDefinition(ComponentLayoutDefinition)

```java
global ComponentLayoutDefinition(ComponentLayoutDefinition other)
```

**Description:** Copy constructor. Creates a new component layout definition that is a clone of another.

**Parameters:**
- `other` - The component layout definition to copy

### Properties

#### `module`

```java
global String module
```

**Description:** The custom component module name, such as `c/myComponent`.

#### `properties`

```java
global Map<String, Object> properties
```

**Description:** Properties to pass to the custom component.

#### `variables`

```java
global List<Variable> variables
```

**Description:** Template variables to expose to the custom component.

**Note:** The getter returns a copy of the variables list. If you modify the returned list, you must set it back
using the setter for changes to take effect.

### Methods

#### `addVariable`

```java
global void addVariable(Variable variable)
```

**Description:** Adds a variable to expose to the custom component.

**Parameters:**
- `variable` - The variable to add

### Nested Classes

#### `Variable`

**Description:** Represents a template variable exposed to a custom component.

**Constructors:**

- `Variable()` - Creates a new variable
- `Variable(String name)` - Creates a new variable with the specified name
- `Variable(String name, String visibility)` - Creates a new variable with name and visibility
- `Variable(Variable other)` - Copy constructor

**Properties:**

- `global String name` - The variable name
- `global String visibility` - The visibility setting for this variable

## See Also
- [Template Configuration Modifier Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api.md)
- [Variable Types Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-variable-types.md)
- [Page Layout Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-page-layout.md)
- [Panel and Items Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-panel-item.md)
- [Definition Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-definition.md)

