---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ada68c5b257222ab8212b0eca6e9f271550b1d3c9cb7153843da33a006d2cb70
title: Apex Template Configuration Modifiers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/atf-template-apex.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45f569e2b783fb78018c1610bd51e2166986fbe3c106265e0e4884c5e4bbf7e4
products:
  - CRM Analytics
---
# Apex Template Configuration Modifiers

## Overview

Programmatically modify a template's configuration at runtime with the `TemplateConfigurationModifier` interface. The configuration includes the template variables and layout. This is useful when you need to dynamically adjust template behavior based on context, user permissions, or other runtime conditions.

**Namespace:** `AppFramework`  
**Available in:** v67.0

## Configure Your Template to Use Your Modifier

To register a `TemplateConfigurationModifier` with your template, add a `configurationModifier` section to your
`template-info.json` file.

### Configuration Example

```json
{
  "label": "Rest Template with apex configuration modifier",
  "name": "rest_template_apex_config_modifier",
  "description": "",
  "templateType": "Library",
  "assetVersion": 66.0,
  "releaseInfo": {
    "templateVersion": "1.0"
  },
  "variableDefinition": "variables.json",
  "layoutDefinition": "layout.json",
  "configurationModifier": {
    "name": "TestApexConfigModifier"
  },
  "chainDefinitions": [
    {
      "type" : "Create",
      "file": "chain.json"
    }
  ]
}
```

### Configuration Properties

- `name`: Required. The name of your Apex class that implements `AppFramework.TemplateConfigurationModifier` (see [Apex Template Configuration Modifiers API Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api.md)).
  This class must be globally accessible.
- `namespace`: Optional. The namespace of your Apex class. If omitted, the value defaults to the org's namespace.

When the template configuration is requested, the framework instantiates your modifier class and invokes the
`modifyConfiguration` method, allowing you to customize the variables and layout before they are returned to the
caller.

## Usage Notes

When implementing a TemplateConfigurationModifier, several patterns and considerations help you write robust, maintainable code. The following sections cover common challenges you'll encounter and recommended approaches for handling them.

### Modifying Collections

When working with properties that return `Map` or `List` objects:

1. **Property getters return copies** - When you call a getter that returns a `Map` (like `configuration.variables`)
   or a `List` (like `layout.pages`, `variableDefinition.excludes`), you receive a copy of the collection.

2. **Changes must be set back** - If you modify the returned collection, you must use the setter to apply your
   changes:

    ```java
    // Get the variables map (returns a copy)
    Map<String, AppFramework.VariableDefinition> vars = configuration.variables;

    // Modify the copy
    vars.put('newVariable', myNewVarDef);

    // Set it back to apply changes
    configuration.variables = vars;
    ```

3. **Helper methods available** - For convenience, helper methods like `addPage()` and `addExclude()` handle the
   get-modify-set pattern for you:

    ```java
    // This is equivalent to getting, modifying, and setting
    layout.addPage(myPageDef);
    ```

For properties that return other `AppFramework` class instances, those can be modified in-place, for example:

```java
configuration.variables.get('MyVar').defaultValue = 'The default value';
configuration.layout.pages[0].backgroundImage = new AppFramework.NamespacedReference('bg-image');
```

### Optimization with Phase

The `context.phase` property allows your modifier to optimize behavior based on how the configuration will be
used:

```java
global AppFramework.TemplateConfiguration modifyConfiguration(
    AppFramework.TemplateConfigurationContext context,
    AppFramework.TemplateConfiguration configuration
) {
    // Skip expensive layout modifications during variable validation
    if (context.phase == AppFramework.TemplateConfigurationContext.Phase.Configuration) {
        // Only modify layout when fetching full configuration
        modifyLayout(configuration.layout);
    }
    
    // Always modify variables
    modifyVariables(configuration.variables);
    
    return configuration;
}
```

### Error Handling

Your `modifyConfiguration` implementation can throw exceptions. These will propagate to the caller and fail the
configuration request:

```java
global AppFramework.TemplateConfiguration modifyConfiguration(
    AppFramework.TemplateConfigurationContext context,
    AppFramework.TemplateConfiguration configuration
) {
    if (!hasRequiredPermissions()) {
        throw new IllegalArgumentException(
            'User lacks required permissions to configure this template'
        );
    }
    // ... modify configuration
    return configuration;
}
```

### Returning Partial Configurations

You can return a configuration with some fields set to `null` to indicate that the template's default should be
used for those parts:

```java
global AppFramework.TemplateConfiguration modifyConfiguration(
    AppFramework.TemplateConfigurationContext context,
    AppFramework.TemplateConfiguration configuration
) {
    configuration.variables = modifyVariables(configuration.variables);
    if (shouldUseDefaults()) {
        // have it use the original values from the variables.json file
        configuration.variables = null;
    }
    return configuration;
}
```

## Complete `TemplateConfigurationModifier` Example

```java
/**
 * Example TemplateConfigurationModifier that adds dynamic variables
 * based on user permissions and modifies layout based on template type.
 */
global class DynamicTemplateModifier implements AppFramework.TemplateConfigurationModifier {
    
    global AppFramework.TemplateConfiguration modifyConfiguration(
        AppFramework.TemplateConfigurationContext context,
        AppFramework.TemplateConfiguration configuration
    ) {
        // Check template context
        AppFramework.Template template = context.template;
        System.debug('Modifying configuration for template: ' + template.name);
        
        // Add a new dynamic variable
        AppFramework.VariableDefinition dynamicVar = new AppFramework.VariableDefinition(
            'User Organization',
            new AppFramework.StringVariableType()
        );
        dynamicVar.description = 'The current user\'s organization name.';
        dynamicVar.defaultValue = UserInfo.getOrganizationName();
        configuration.variables.put('userOrg', dynamicVar);
        
        // Set the modified variables back
        configuration.variables = dynamicVar;
        
        // Only modify layout during full configuration fetch
        if (context.phase == AppFramework.TemplateConfigurationContext.Phase.Configuration) {
            // Add an additional page that references the new variable
            AppFramework.PageLayoutDefinition settingsPage = createSettingsPage('userOrg');
            configuration.layout.addPage(settingsPage);
        }
        
        return configuration;
    }
    
    private AppFramework.PageLayoutDefinition createSettingsPage(String variableName) {
        // Create a configuration page with a single column layout
        AppFramework.ConfigurationPageLayoutDefinition page = new AppFramework.ConfigurationPageLayoutDefinition();
        page.title = 'Settings';
        
        // Create a single column layout
        AppFramework.SingleColumnLayoutDefinition layout = new AppFramework.SingleColumnLayoutDefinition();
        
        // Add a variable item pointing to the 'userOrg' variable
        AppFramework.VariableItemDefinition varItem = new AppFramework.VariableItemDefinition(variableName);
        layout.addItem(varItem);
        
        page.layout = layout;
        return page;
    }
}
```

## See Also

- [Template Configuration Modifiers API Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api.md)
- [Variable Types Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-variable-types.md)
- [Page Layout Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-page-layout.md)
- [Panel and Items Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-panel-item.md)
- [Definition Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-definition.md)
