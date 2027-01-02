---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a8c414105f793228d1e85321ab630141538314389b4eda8b4392123aebaa47c
title: Panel and Item Apex Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/atf-template-apex-api-panel-item.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-panel-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db620e3a3afcd7d258a572bc3f3b41351a3bc15e265f05084851e26e72922da0
products:
  - CRM Analytics
---
# Panel and Item Apex Reference

Panels and items are the building blocks of layouts. Use these classes to arrange variables, text, images, and custom components within your configuration UI.

## `AppFramework.PanelDefinition`

**Description:** Represents a layout page panel containing items.

**Available in:** v67.0

### Constructors

#### `PanelDefinition()`

```java
global PanelDefinition()
```

**Description:** Creates a new panel definition.

#### `PanelDefinition(List<AppFramework.PanelItemDefinition>)`

```java
global PanelDefinition(List<AppFramework.PanelItemDefinition> items)
```

**Description:** Creates a new panel definition with the specified items.

**Parameters:**
- `items` - The list of panel items

#### `PanelDefinition(PanelDefinition)`

```java
global PanelDefinition(PanelDefinition other)
```

**Description:** Copy constructor. Creates a new panel definition that is a clone of another.

**Parameters:**
- `other` - The panel definition to copy

### Properties

#### `items`

```java
global List<AppFramework.PanelItemDefinition> items
```

**Type:** `AppFramework.PanelItemDefinition`

**Description:** The list of items in this panel.

**Note:** The getter returns a copy of the items list. If you modify the returned list, you must set it back using
the setter for changes to take effect.

### Methods

#### `addItem`

```java
global void addItem(AppFramework.PanelItemDefinition item)
```

**Description:** Adds an item to this panel.

**Parameters:**
- `item` - The panel item to add

---

## `AppFramework.PanelItemDefinition`

**Description:** An abstract base class for layout panel items.

**Available in:** v67.0

### Enums

#### `AppFramework.PanelItemDefinition.ItemType`

```java
global enum ItemType {
    Variable,
    Text,
    Image,
    LinkBox,
    GroupBox,
    Component
}
```

**Description:** The type of panel item.

### Properties

#### `type`

```java
global ItemType type
```

**Type:** `AppFramework.PanelItemDefinition.ItemType`

**Description:** The item type. This property is read-only.

#### `visibility`

```java
global String visibility
```

**Description:** A condition expression that determines if this item should be visible.

---

## `AppFramework.VariableItemDefinition`

**Description:** Represents a variable layout panel item. Extends [`AppFramework.PanelItemDefinition`](#appframeworkpanelitemdefinition).

**Available in:** v67.0

### Constructors

#### `VariableItemDefinition()`

```java
global VariableItemDefinition()
```

**Description:** Creates a new variable item definition.

#### `VariableItemDefinition(String)`

```java
global VariableItemDefinition(String name)
```

**Description:** Creates a new variable item definition referencing the specified variable.

**Parameters:**
- `name` - The variable name

#### `VariableItemDefinition(VariableItemDefinition)`

```java
global VariableItemDefinition(VariableItemDefinition other)
```

**Description:** Copy constructor. Creates a new variable item definition that is a clone of another.

**Parameters:**
- `other` - The variable item definition to copy

### Properties

#### `name`

```java
global String name
```

**Description:** The name of the template variable this item displays.

#### `label`

```java
global String label
```

**Description:** The display label for this item. This value overrides the variable's label.

#### `subText`

```java
global String subText
```

**Description:** Supplementary text displayed below the label.

#### `variant`

```java
global String variant
```

**Description:** The visual variant for this item, such as `CheckboxTiles` or `CenteredCheckboxTiles`.

#### `description`

```java
global String description
```

**Description:** The description text for this item.

#### `icon`

```java
global String icon
```

**Description:** Icon name to display with this item.

#### `iconAlternativeText`

```java
global String iconAlternativeText
```

**Description:** Alternative text for the icon, for accessibility.

#### `tiles`

```java
global Map<String, TileInfo> tiles
```

**Description:** Map of tile configurations for tile variant display.

**Note:** The getter returns a copy of the tiles map. If you modify the returned map, you must set it back using the
setter for changes to take effect.

#### `options`

```java
global Map<String, OptionInfo> options
```

**Description:** Map of option configurations for picklist or combobox displays.

**Note:** The getter returns a copy of the options map. If you modify the returned map, you must set it back using
the setter for changes to take effect.

### Nested Classes

#### `TileInfo`

**Description:** Configuration for displaying a variable value as a tile.

**Properties:**

- `global String size` - The tile size
- `global String label` - The tile label
- `global String description` - The tile description
- `global String bodyTitle` - The title within the tile body
- `global String bodyDescription` - The description within the tile body
- `global String iconName` - Icon to display in the tile
- `global String iconSize` - Size of the icon
- `global TileImage image` - Image to display in the tile
- `global String badge` - Badge text to display on the tile
- `global String visibility` - Visibility condition for the tile

#### `TileImage`

**Description:** Image configuration for a tile.

**Properties:**

- `global String name` - The image resource name
- `global String namespace` - The namespace of the image resource
- `global String size` - The image size
- `global String padding` - Padding around the image

#### `OptionInfo`

**Description:** Configuration for displaying an option in a picklist or combobox.

**Properties:**

- `global String label` - The option label
- `global String icon` - Icon to display with the option
- `global String iconAlternativeText` - Alternative text for the icon
- `global String subText` - Supplementary text for the option

---

## `AppFramework.TextItemDefinition`

**Description:** Represents a text layout panel item. Extends [`AppFramework.PanelItemDefinition`](#appframeworkpanelitemdefinition).

**Available in:** v67.0

### Constructors

#### `TextItemDefinition()`

```java
global TextItemDefinition()
```

**Description:** Creates a new text item definition.

#### `TextItemDefinition(String)`

```java
global TextItemDefinition(String text)
```

**Description:** Creates a new text item definition with the specified text.

**Parameters:**
- `text` - The text content

#### `TextItemDefinition(TextItemDefinition)`

```java
global TextItemDefinition(TextItemDefinition other)
```

**Description:** Copy constructor. Creates a new text item definition that is a clone of another.

**Parameters:**
- `other` - The text item definition to copy

### Properties

#### `text`

```java
global String text
```

**Description:** The text content to display.

#### `variant`

```java
global String variant
```

**Description:** The visual variant for this text item, such as `SubHeader` or `RichText`.

#### `title`

```java
global String title
```

**Description:** The title for this text item.

---

## `AppFramework.ImageItemDefinition`

**Description:** Represents an image layout panel item. Extends [`AppFramework.PanelItemDefinition`](#appframeworkpanelitemdefinition).

**Available in:** v67.0

### Constructors

#### `ImageItemDefinition()`

```java
global ImageItemDefinition()
```

**Description:** Creates a new image item definition.

#### `ImageItemDefinition(String)`

```java
global ImageItemDefinition(String name)
```

**Description:** Creates a new image item definition with the specified image name.

**Parameters:**
- `name` - The image resource name

#### `ImageItemDefinition(String, String)`

```java
global ImageItemDefinition(String namespace, String name)
```

**Description:** Creates a new image item definition with the specified namespace and image name.

**Parameters:**
- `namespace` - The namespace of the image resource
- `name` - The image resource name

#### `ImageItemDefinition(AppFramework.NamespacedReference)`

```java
global ImageItemDefinition(AppFramework.NamespacedReference image)
```

**Description:** Creates a new image item definition with the specified image reference.

**Parameters:**
- `image` - The namespaced image reference

#### `ImageItemDefinition(ImageItemDefinition)`

```java
global ImageItemDefinition(ImageItemDefinition other)
```

**Description:** Copy constructor. Creates a new image item definition that is a clone of another.

**Parameters:**
- `other` - The image item definition to copy

### Properties

#### `image`

```java
global AppFramework.NamespacedReference image
```

**Type:** [`AppFramework.NamespacedReference`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-definition.md#appframeworknamespacedreference)

**Description:** The image resource reference. If set, this can be modified in-place or set to replace the
reference.

---

## `AppFramework.LinkBoxItemDefinition`

**Description:** Represents a link box layout panel item. Extends [`AppFramework.PanelItemDefinition`](#appframeworkpanelitemdefinition).

**Available in:** v67.0

### Constructors

#### `LinkBoxItemDefinition()`

```java
global LinkBoxItemDefinition()
```

**Description:** Creates a new link box item definition.

#### `LinkBoxItemDefinition(String)`

```java
global LinkBoxItemDefinition(String text)
```

**Description:** Creates a new link box item definition with the specified text.

**Parameters:**
- `text` - The link text

#### `LinkBoxItemDefinition(LinkBoxItemDefinition)`

```java
global LinkBoxItemDefinition(LinkBoxItemDefinition other)
```

**Description:** Copy constructor. Creates a new link box item definition that is a clone of another.

**Parameters:**
- `other` - The link box item definition to copy

### Properties

#### `text`

```java
global String text
```

**Description:** The link text to display.

#### `icon`

```java
global String icon
```

**Description:** Icon name to display with the link.

#### `title`

```java
global String title
```

**Description:** The title for this link box.

#### `url`

```java
global String url
```

**Description:** The URL for the link.

---

## `AppFramework.GroupBoxItemDefinition`

**Description:** Represents a group box layout panel item that contains other items. Extends [`AppFramework.PanelItemDefinition`](#appframeworkpanelitemdefinition).

**Available in:** v67.0

### Constructors

#### `GroupBoxItemDefinition()`

```java
global GroupBoxItemDefinition()
```

**Description:** Creates a new group box item definition.

#### `GroupBoxItemDefinition(GroupBoxItemDefinition)`

```java
global GroupBoxItemDefinition(GroupBoxItemDefinition other)
```

**Description:** Copy constructor. Creates a new group box item definition that is a clone of another.

**Parameters:**
- `other` - The group box item definition to copy

### Properties

#### `text`

```java
global String text
```

**Description:** The text label for this group box.

#### `description`

```java
global String description
```

**Description:** The description text for this group box.

#### `items`

```java
global List<AppFramework.PanelItemDefinition> items
```

**Type:** `List<AppFramework.PanelItemDefinition>`

**Description:** The list of items contained within this group box.

**Note:** The getter returns a copy of the items list. If you modify the returned list, you must set it back using
the setter for changes to take effect.

### Methods

#### `addItem`

```java
global void addItem(AppFramework.PanelItemDefinition item)
```

**Description:** Adds an item to this group box.

**Parameters:**
- `item` - The panel item to add

---

## `AppFramework.ComponentItemDefinition`

**Description:** Represents a custom Lightning Web Component (LWC) layout panel item. Extends [`AppFramework.PanelItemDefinition`](#appframeworkpanelitemdefinition)`.

**Available in:** v67.0

### Constructors

#### `ComponentItemDefinition()`

```java
global ComponentItemDefinition()
```

**Description:** Creates a new component item definition.

#### `ComponentItemDefinition(String)`

```java
global ComponentItemDefinition(String module)
```

**Description:** Creates a new component item definition with the specified module.

**Parameters:**
- `module` - The component module name

#### `ComponentItemDefinition(ComponentItemDefinition)`

```java
global ComponentItemDefinition(ComponentItemDefinition other)
```

**Description:** Copy constructor. Creates a new component item definition that is a clone of another.

**Parameters:**
- `other` - The component item definition to copy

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
- [Layout Definition Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-layout-definition.md)
- [Page Layout Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-page-layout.md)
- [Definition Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-definition.md)