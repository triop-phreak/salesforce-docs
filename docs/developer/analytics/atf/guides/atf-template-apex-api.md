---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c147d89e90f7be480287b20544722b23cfee24b47a9a65813d373acef4126a1b
title: Template Configuration Modifier Apex Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/atf-template-apex-api.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b9a0f2e0fd1f1e3b4fab736b2f71d06e01a6f7c174a04b680932c2d6bcd3305
products:
  - CRM Analytics
---
# Template Configuration Modifier Apex Reference

The `TemplateConfigurationModifier` interface is the entry point for programmatic configuration customization. Implement this interface to intercept and modify template configurations at runtime.

## `AppFramework.TemplateConfigurationModifier`

**Description:** An interface that is registered with a template to programmatically modify the template
configuration (e.g., layout and variables) when requested.

**Available in:** v67.0

### Methods

#### `modifyConfiguration`

```apex
global AppFramework.TemplateConfiguration modifyConfiguration(
    AppFramework.TemplateConfigurationContext context,
    AppFramework.TemplateConfiguration configuration
)
```

**Description:** Modify the passed-in layout and variable definitions for the specified template. This method can
throw an exception, which will fail the outer request for the template configuration.

**Parameters:**
- `context` - The context for the call, including the template information and the phase of the operation
- `configuration` - The default configuration that can be modified in place

**Returns:** The configuration to be used. Will revert to the default template configuration if `null` is returned.
If a field of the configuration is `null`, then the template's default for that part will be used. If modifying the
config elements in place, you can return the passed-in configuration.

**Example:**

```java
global class MyTemplateModifier implements AppFramework.TemplateConfigurationModifier {
    global AppFramework.TemplateConfiguration modifyConfiguration(
        AppFramework.TemplateConfigurationContext context,
        AppFramework.TemplateConfiguration configuration
    ) {
        // Add a new variable
        AppFramework.VariableDefinition newVar = new AppFramework.VariableDefinition(
            'My Variable',
            new AppFramework.StringVariableType()
        );
        configuration.variables.put('myNewVar', newVar);
        
        // Return the modified configuration
        return configuration;
    }
}
```

---

## `AppFramework.TemplateConfigurationContext`

**Description:** Represents the information about the request for the configuration.

### Enums

#### `AppFramework.TemplateConfigurationContext.Phase`

```apex
global enum Phase {
    Configuration,
    VariableValidation
}
```

**Description:** Specifies for what operation the configuration is going to be used. This can be checked if the
modifier implementation wants to make any optimizations or behavior changes. For example, skip layout changes during
`VariableValidation`.

**Values:**
- `Configuration` - For a regular configuration fetch
- `VariableValidation` - When fetching variable definitions for validating variable values

### Properties

#### phase

```java
global AppFramework.TemplateConfigurationContext.Phase phase
```

**Type:** `AppFramework.TemplateConfigurationContext.Phase`
**Description:** The phase of the configuration request (`Configuration` or `VariableValidation`). This property is
read-only.

#### `template`

```java
global AppFramework.Template template
```

**Type:** `AppFramework.Template`

**Description:** The template for which configuration is being requested. This property is read-only.

#### `chainType`

```java
global String chainType
```

**Description:** The chain type from the request, for example `Create` or `Update`, may be null if not specified, will be null for `VariableValidation` phase. Available in v68.0.

#### `chainName`

```java
global String chainName
```

**Description:** The chain name from the request, may be null if not specified, will be null for `VariableValidation` phase.  Available in v68.0. 

---

## `AppFramework.Template` 

**Description:** Represents the base information of a template.

**Available in:** v67.0

### Properties

#### `id`

```apex
global String id
```

**Description:** The unique identifier of the template. This property is read-only.

#### `name`

```java
global String name
```

**Description:** The API name of the template. This property is read-only.

#### `namespace`

```java
global String namespace
```

**Description:** The namespace of the template (if applicable). This property is read-only.

#### `templateVersion`

```java
global String templateVersion
```

**Description:** The version string of the template. This property is read-only.

#### `label`

```java
global String label
```

**Description:** The display label of the template. This property is read-only.

#### `description`

```java
global String description
```

**Description:** The description of the template. This property is read-only.

#### `templateType`

```java
global String templateType
```

**Description:** The type of the template, for example `Application`. This property is read-only.

#### `templateSubtype`

```java
global String templateSubtype
```

**Description:** The subtype of the template (if applicable). This property is read-only.

#### `assetVersion`

```java
global Double assetVersion
```

**Description:** The asset version of the template. This property is read-only.

---

## `AppFramework.TemplateConfiguration`

**Description:** Represents a template's configuration, such as variables and layout.

**Available in:** v67.0

### Constructors

#### `TemplateConfiguration()`

```java
global TemplateConfiguration()
```

**Description:** Creates a new empty template configuration with null variables and layout.

#### `TemplateConfiguration(Map<String, AppFramework.VariableDefinition>, AppFramework.UiLayoutDefinition)`

```java
global TemplateConfiguration(
    Map<String, AppFramework.VariableDefinition> variables,
    AppFramework.UiLayoutDefinition layout
)
```

**Description:** Creates a new template configuration with the specified variables and layout.

**Parameters:**
- `variables` - The map of variable names to variable definitions.
- `layout` - The UI layout definition.

### Properties

#### `variables`

```java
global Map<String, AppFramework.VariableDefinition> variables
```

**Type:** `Map<String, AppFramework.VariableDefinition>`

**Description:** The variables map. This collection can be modified in-place or set to replace the full set of variables.

#### `layout`

```java
global AppFramework.UiLayoutDefinition layout
```

**Type:** [`AppFramework.UiLayoutDefinition`](#appframeworkuilayoutdefinition)

**Description:** The layout. This can be modified in-place or set to replace the full layout.

---

## `AppFramework.VariableDefinition`

**Description:** Represents a template variable definition.

**Available in:** v67.0

### Constructors

#### `VariableDefinition(AppFramework.VariableType)`

```java
global VariableDefinition(AppFramework.VariableType v)
```

**Description:** Creates a new variable definition with the specified type and no label.

**Parameters:**
- `v` - The variable type

#### `VariableDefinition(String, AppFramework.VariableType)`

```java
global VariableDefinition(String label, AppFramework.VariableType v)
```

**Description:** Creates a new variable definition with the specified label and type.

**Parameters:**
- `label` - The display label for the variable
- `v` - The variable type

#### `VariableDefinition(VariableDefinition)`

```java
global VariableDefinition(VariableDefinition other)
```

**Description:** Copy constructor. Creates a new variable definition that is a clone of another.

**Parameters:**
- `other` - The variable definition to copy

### Properties

#### `label`

```java
global String label
```

**Description:** The display label for the variable.

#### `description`

```java
global String description
```

**Description:** The description text for the variable.

#### `variableType`

```apex
global AppFramework.VariableType variableType
```

**Type:** [`AppFramework.VariableType`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-variable-types.md#appframeworkvariabletype)

**Description:** The type of the variable, for example `String`, `Boolean`, or `SObject`. This property is read-only.

#### `defaultValue`

```java
global Object defaultValue
```

**Description:** The default value for the variable. The type of the Object should match the variable type.

#### `initialValue`

```java
global Object initialValue
```

**Description:** The initial value for the variable. This property is read-only.

#### `computedValue`

```java
global Object computedValue
```

**Description:** The computed value for the variable. This will initially be the same as `initialValue`. If set, it
is used as the initial value for the variable.

#### `excludeSelected`

```java
global Boolean excludeSelected
```

**Description:** Indicates whether to exclude the selected items (`true`) or not (`false`). Used with variable types that support selection.

#### `excludes`

```java
global List<String> excludes
```

**Description:** A list of values to exclude from selection options.

**Note:** The getter returns a copy of the excludes list. If you modify the returned list, you must set it back
using the setter for changes to take effect.

### Methods

#### `addExclude`

```java
global void addExclude(String exclude)
```

**Description:** Adds a value to the list of excludes.

**Parameters:**
- `exclude` - The value to exclude

---

## `AppFramework.UiLayoutDefinition`

**Description:** Represents a template layout definition.

**Available in:** v67.0

### Constructors

#### `UiLayoutDefinition()`

```java
global UiLayoutDefinition()
```

**Description:** Creates a new empty UI layout definition.

#### `UiLayoutDefinition(UiLayoutDefinition)`

```java
global UiLayoutDefinition(UiLayoutDefinition other)
```

**Description:** Copy constructor. Creates a new UI layout definition that is a clone of another.

**Parameters:**
- `other` - The UI layout definition to copy

### Properties

#### `pages`

```java
global List<AppFramework.PageLayoutDefinition> pages
```

**Type:** `List<`[`AppFramework.PageLayoutDefinition`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-page-layout.md#appframeworkpagelayoutdefinition)`>`

**Description:** The list of page layout definitions that make up the UI.

**Note:** The getter returns a copy of the pages list. If you modify the returned list, you must set it back using
the setter for changes to take effect.

#### `appDetails`

```java
global AppFramework.AppDetailsDefinition appDetails
```

**Type:** [`AppFramework.AppDetailsDefinition`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-definition.md#appframeworkappdetailsdefinition)

**Description:** The app details for the layout. If set, this can be modified in-place or set to replace the full
details.

#### `navigationPanel`

```java
global AppFramework.NavigationPanelDefinition navigationPanel
```

**Type:** [`AppFramework.NavigationPanelDefinition`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-definition.md#appframeworknavigationpaneldefinition)

**Description:** The navigation panel information for the wizard. If set, this can be modified in-place or set to
replace the full details.

### Methods

#### `addPage`

```java
global void addPage(AppFramework.PageLayoutDefinition page)
```

**Description:** Adds a page to the layout.

**Parameters:**
- `page` - The page layout definition to add

## See Also
- [Variable Types Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-variable-types.md)
- [Layout Definition Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-layout-definition.md)
- [Page Layout Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-page-layout.md)
- [Panel and Items Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-panel-item.md)
- [Definition Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-definition.md)
