---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ca971aa369b550a1c76f47ec8942b0c68c2ca57850421311ca6731897299d54
title: Build Rich UI Experiences with HXL Widgets
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/guides/build-rich-ui/hxl-rich-ui.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/guide/hxl-rich-ui.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5fdd0ea6ae838a7fd9f47c4074ceb7fcba18411b5f302d840359f74082276427
products:
  - Salesforce Platform
---
# Build Rich UI Experiences with HXL Widgets

Widgets are platform-independent UI compositions. With widgets, you define rich, interactive interfaces once and deploy them across supported Salesforce applications and third-party platforms.

You build widgets by defining their composition in JSON files. Understand these core concepts to compose and deploy widgets.

## Supported Applications and Platforms

Widgets can be viewed in the following channels:

- Agentforce Employee agent in Lightning Experience and [Microsoft Teams (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.msteams_overview.htm&type=5)
- Agentforce Service Agent in Enhanced Chat v2
- Agentforce Employee agent on Mobile (iOS and Android)
- Agentforce Service agent via Agentforce Mobile SDK for Mobile Apps (iOS and Android)
- ChatGPT (via Model Context Protocol)
- Claude (via Model Context Protocol)
- Slackbot (via Model Context Protocol)

## Building Blocks of a Widget

A widget consists of these building blocks.

- **Composition file** `({compName}.json)` defines the visual UI composition. It specifies which components render, their layout and data bindings by using `{!$attrs.attributeName}` token expressions.
- **Widget configuration file** `({widgetName}.uiwidget-meta.xml)` defines the widget’s label, description, and type.
- **Schema file** defines the attribute contract. It outlines the attributes and their associated Lightning types that the widget accepts, including validation rules, data types, and display metadata.

## UiWidgetBundle Metadata Type

The UiWidgetBundle metadata type describes the widgets. It's available in API version 67.0 and later.

## Understand the UiWidgetBundle Structure

UiWidgetBundle components are stored in the `uiWidgets` folder and consist of a [composition file](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-composition.md), [widget configuration file](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-configuration.md), and optional [schema file](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-schema.md). See [UiWidgetBundle](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_uiwidgetbundle.htm).

For a detailed example of this structure, see [Example: Mapping a Hotel Card Widget](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-example-mapping.md).

### Use Salesforce CLI or Metadata API to Deploy UiWidgetBundles

To deploy a UiWidgetBundle to your Salesforce org, use Metadata API or Salesforce CLI commands. Metadata API uses a manifest file that defines the metadata that you want to deploy.

Here’s an example `package.xml` manifest file for a UiWidgetBundle that includes the widget `hotelCard`.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>hotelCard</members>
        <name>UiWidgetBundle</name>
    </types>
    <version>67.0</version>
</Package>
```

To delete a widget, you must deploy a `destructiveChanges` package to your org that lists the widgets to delete.

### Salesforce CLI Commands and Packaging Support

Use the Salesforce CLI `project` commands to deploy, retrieve, and track the source files for the UiWidgetBundle metadata type in your Salesforce DX project. See [project Commands](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_project_commands_unified.htm#cli_reference_project_commands_unified) in the Salesforce CLI Command Reference.

This example shows how to deploy a UiWidgetBundle called `hotelCard` to an org with alias `my-org`:

```
sf project deploy start --metadata UiWidgetBundle:hotelCard --target-org my-org
```

Packaging supports the UiWidgetBundle metadata type that describes widgets. You can include the UiWidgetBundle in the second-generation (2GP) package. See the [Second-Generation Managed Packaging Developer Guide](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/packaging-packageable-components.html#mdc_lightning_types).

## Connect Your Widget to a Custom Lightning Type

To render dynamic data in a widget, connect the widget to a custom Lightning type. In the custom Lightning type’s `renderer.json` file, reference the widget and map properties defined by the custom Lightning type to attributes defined in the widget’s `schema.json` file.

The widget bundle’s composition file, widget configuration file, and schema file don’t change based on the supported Salesforce application or third-party platform where the widget renders.

**note:** Don’t use the Lightning Types page in Setup to create or modify custom Lightning types that reference widgets. Define and update these custom Lightning types in your Salesforce DX project, and deploy the LightningTypeBundle metadata by using Salesforce CLI or Metadata API.

### Choose the Custom Lightning Type Configuration

Choose the custom Lightning type configuration based on the scenario in which the widget renders.

| Rendering Scenario                                                       | Custom Lightning Type Configuration    | Widget Attribute Mapping |
| ------------------------------------------------------------------------ | -------------------------------------- | ------------------------ |
| Agent action output rendered in Lightning Experience or Enhanced Chat v2 | One Apex-based custom Lightning type   | Direct mapping           |
| MCP server tool output rendered in an MCP channel                        | One object-based custom Lightning type | Nested mapping           |

For agent action output, the Apex-based custom Lightning type references an Apex class in `schema.json`. The class’s `@AuraEnabled` variables define the output properties. The custom Lightning type’s `renderer.json` maps those properties to attributes in the widget’s `schema.json`.

For MCP server tool output, create one object-based custom Lightning type. This applies only to Apex invocable actions exposed as MCP tools. The custom Lightning type defines the structure of the data that the action returns. Its properties can use standard Lightning types or reference Apex class types that describe the returned values. The custom Lightning type’s `renderer.json` maps those properties from schema to attributes in the widget’s `schema.json`.

For general information about creating custom Lightning types, see [Apex-Based Custom Lightning Types](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types-apex.html) and [Object-Based Custom Lightning Types](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types-object.html).

### Reference the Widget

Reference your widget in the Lightning type's `renderer.json` file by using the `componentOverrides` syntax. The `definition` field uses this format: `@widget/{namespace}/{widgetName}`

- Local Org (`@widget/c/hotelCard`): References a widget named `hotelCard` in your org’s namespace.

This example shows a basic widget reference:

```json
{
  "renderer": {
    "componentOverrides": {
      "$": {
        "definition": "@widget/c/hotelCard"
      }
    }
  }
}
```

**note:** Referencing widgets in `editor.json` isn’t currently supported. When you reference a widget in a Lightning type, create a `renderer.json` file at the root level (parallel to `schema.json`). Don’t use channel-specific subfolders. This structure differs from Lightning Web Component (LWC) overrides, which use channel-specific subfolders (such as `lightningDesktopGenAi/`). See [Understand the LightningTypeBundle Structure](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types-core.html#understand-the-lightningtypebundle-structure).

### Widget Attribute Mapping

Attribute mapping connects the data properties represented by a custom Lightning type to attributes defined in the widget’s `schema.json` file. Define the mapping in the attributes object of the custom Lightning type’s `renderer.json` file.

In the renderer’s attributes object, each entry maps a custom Lightning type property to a widget attribute.

- The key is an attribute defined in the widget’s `schema.json` file.
- The value references a property or nested property represented by the custom Lightning type. Use an expression such as `{!$attrs.propertyName}` for a direct property or `{!$attrs.parentProperty.propertyName}` for a nested property.

**note:** Attribute mapping requires a `schema.json` file in your widget to define the attributes. Widgets without a `schema.json` file can only display static content.

The property reference depends on the rendering scenario:

- Agent action output uses direct property references.
- MCP server tool output uses nested property references.

<div id="map-agentforce-action-output"></div>

#### Map Agent Action Output

For agent action output rendered in Lightning Experience, map properties represented by the Apex-based custom Lightning type directly to widget attributes.

This example shows attribute mapping in a `renderer.json` file that connects properties represented by the custom Lightning type to the `hotelCard` widget.

```json
{
  "renderer": {
    "componentOverrides": {
      "$": {
        "definition": "@widget/c/hotelCard",
        "attributes": {
          "hotelId": "{!$attrs.hotelId}",
          "name": "{!$attrs.name}",
          "city": "{!$attrs.city}",
          "checkInTime": "{!$attrs.checkInTime}",
          "checkOutTime": "{!$attrs.checkOutTime}",
          "pricePerNight": "{!$attrs.pricePerNight}",
          "rating": "{!$attrs.rating}"
        }
      }
    }
  }
}
```

In this example:

- The keys (`hotelId`, `name`, `city`, `checkInTime`, `checkOutTime`, `pricePerNight`, and `rating`) are attributes defined in the widget’s `schema.json` file.
- The values (`{!$attrs.hotelId}`, `{!$attrs.name}`, `{!$attrs.city}`, `{!$attrs.checkInTime}`, `{!$attrs.checkOutTime}`, `{!$attrs.pricePerNight}`, and `{!$attrs.rating}`) directly reference properties represented by the Apex-based custom Lightning type.

For information about creating the custom Lightning type, see [Apex-Based Custom Lightning Types](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types-apex.html).

#### Map MCP Server Tool Output

For a custom MCP server tool rendered in ChatGPT, Claude, or Slackbot, map properties represented by the object-based custom Lightning type directly to widget attributes.

This example shows attribute mapping in a `renderer.json` file that maps properties represented by the custom Lightning type to `hotelCard` widget attributes.

```json
{
  "renderer": {
    "componentOverrides": {
      "$": {
        "definition": "@widget/c/hotelCard",
        "attributes": {
          "hotelId": "{!$attrs.hotelInfo.hotelId}",
          "name": "{!$attrs.hotelInfo.name}",
          "city": "{!$attrs.hotelInfo.city}",
          "checkInTime": "{!$attrs.hotelInfo.checkInTime}",
          "checkOutTime": "{!$attrs.hotelInfo.checkOutTime}",
          "pricePerNight": "{!$attrs.hotelInfo.pricePerNight}",
          "rating": "{!$attrs.hotelInfo.rating}"
        }
      }
    }
  }
}
```

In this example:

- The keys (`hotelId`, `name`, `city`, `checkInTime`, `checkOutTime`, `pricePerNight`, and `rating`) are attributes defined in the widget’s `schema.json` file.
- `hotelInfo` is a property defined in the object-based custom Lightning type. Its `lightning:type` value references the `HotelSearchResult.cls` Apex class.
- The final segment of each property reference, such as `hotelId`, `name`, or `rating`, references a field in the `HotelSearchResult.Hotel` Apex class.

For the required custom Lightning type configuration and MCP-specific schema requirements, see [Configure Custom Lightning Types for an MCP Server Tool](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-rich-ui.md#configure-custom-lightning-types-for-an-mcp-server-tool).

## Configure Custom Lightning Types for an MCP Server Tool

To render MCP server tool output in a widget, create an object-based custom Lightning type.

For general information about object-based custom Lightning types, see [Object-Based Custom Lightning Types](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types-object.html).

### Define an Object-based Custom Lightning Type

An object-based custom Lightning type defines the structure of the action-specific response. Its properties can use Apex class type references to describe values returned by the Apex invocable action.

This example shows the `schema.json` file. It defines a `hotelInfo` property whose `lightning:type` value references the `Hotel` inner class in the `HotelSearchResult` Apex class.

```json
{
  "title": "Hotel Info Result",
  "description": "Invocable-action output fields for the HotelSearchResult MCP tool",
  "type": "object",
  "lightning:type": "lightning__objectType",
  "unevaluatedProperties": false,
  "lightning:tags": ["mcp"],
  "properties": {
    "hotelInfo": {
      "title": "Hotel Info",
      "lightning:type": "@apexClassType/c__HotelSearchResult$Hotel"
    }
  }
}
```

For an object-based custom Lightning type:

- Set type to `object`.
- Set `lightning:type` to `lightning__objectType`.
- Include `mcp` in `lightning:tags`.
- Set `unevaluatedProperties` to `false`.
- Define the properties as per the invocable action response.

### Add the Renderer

Add `renderer.json` to the root of the object-based custom Lightning type bundle, parallel to its `schema.json` file.

Map nested properties to the flat attributes defined in the widget’s `schema.json` file.

This example maps hotel information under `hotelInfo` to attributes defined in the `hotelCard` widget’s schema.

```json
{
  "renderer": {
    "componentOverrides": {
      "$": {
        "definition": "@widget/c/hotelCard",
        "attributes": {
          "hotelId": "{!$attrs.hotelInfo.hotelId}",
          "name": "{!$attrs.hotelInfo.name}",
          "city": "{!$attrs.hotelInfo.city}",
          "checkInTime": "{!$attrs.hotelInfo.checkInTime}",
          "checkOutTime": "{!$attrs.hotelInfo.checkOutTime}",
          "pricePerNight": "{!$attrs.hotelInfo.pricePerNight}",
          "rating": "{!$attrs.hotelInfo.rating}"
        }
      }
    }
  }
}
```

In this example:

- The keys (`hotelId`, `name`, `city`, `checkInTime`, `checkOutTime`, `pricePerNight`, and `rating`) are attributes defined in the `hotelCard` widget’s `schema.json` file.
- `hotelInfo` is a property in the object-based custom Lightning type.
- The final segment of each expression references a property in the `HotelSearchResult.cls` Apex class.

### Understand the File Structure

This example uses an MCP server tool for hotel information and a widget named `hotelCard`.

```
myProject/
  force-app/
    main/
      default/
        uiWidgets/
          hotelCard/
            hotelCard.json
            hotelCard.uiwidget-meta.xml
            schema.json
        lightningTypes/
          hotelInfoResult/
            schema.json
            renderer.json
```

In this structure:

- `hotelInfoResult` is the bundle for the object-based custom Lightning type.
- The `hotelInfoResult` bundle contains `schema.json` and `renderer.json`.
- `hotelCard` is the widget bundle.

## Understand Namespace Prefixes for Widget References

When you reference a widget from a Lightning type, use the correct namespace prefix.

**For widgets created in your org**

Use the `c` namespace prefix. This rule applies even if your org has its own namespace. For example, if your org's namespace is `myOrgNamespace` and you create a widget named `hotelCard`, refer to it as `c/hotelCard`.

This `renderer.json` file uses the `c` namespace to reference a widget.

```json
{
  "renderer": {
    "componentOverrides": {
      "$": {
        "definition": "@widget/c/hotelCard"
      }
    }
  }
}
```

## See Also

- [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm)
- [Deleting Components from an Organization](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_deploy_deleting_files.htm)
- [Metadata Coverage Report](https://developer.salesforce.com/docs/success/metadata-coverage-report/references/coverage-report/v64.0/metadata-coverage-report.html)
- [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference.html)
- [Use Managed Packages to Develop Your AgentExchange Solution](https://developer.salesforce.com/docs/platform/isvforce/guide/managed-packaging-intro.html)
- [Get Started with Lightning Types](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types.html)
- [Example: Mapping a Hotel Card Widget for Agentforce](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-example-mapping.md)
- [Example: Mapping a Hotel Card Widget for MCP](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-example-mapping-mcp.md)
- [Use HXL Widgets on MCP Channels](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-mcp-channels.md)
- [Get Started with Lightning Types](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types.html)
- [Core Concepts of Custom Lightning Types](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types-core.html)
