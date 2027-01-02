---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed662a812de316c3b3aa77a2ab08b07f20b3a704e43a9f0e0e9e0e58b9aecb70
title: UiWidgetBundle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-uiwidgetbundle.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-uiwidgetbundle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2245782620266be29cc5ac0b4980e2bf81efa0c44a71e2acebf357b8ae9ccb6
products:
  - Salesforce Platform
---
# UiWidgetBundle

Represents a widget. Use widgets to define reusable UI compositions once and deploy them across supported Salesforce applications and third-party channels. Deploy this bundle to your Salesforce org to make the widget available.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

UiWidgetBundle components are stored in the `uiWidgets` folder.

Here’s an example of the UiWidgetBundle structure.

```
+--myMetadataPackage
    +--uiWidgets (1)
        +--WIDGET_NAME (2)
		+--WIDGET_NAME.json (3)
		+--WIDGET_NAME.uiwidget-meta.xml(4)
		+--schema.json (5)
```

The bundle includes these resources.

- The `uiWidgets` folder (1) contains a folder for each created widget in the format `{widgetName}` (2).
- Each widget folder contains a `{widgetName}.json` file (3) that defines the JSON UI composition structure for the widget, specifying the component layout, nesting, and data bindings.
- Each widget folder also contains a `{widgetName}.uiwidget-meta.xml` file (4) that defines the widget type.
- Finally, an optional `schema.json` file (5) defines the attribute contract—the attributes and their associated Lightning types the widget accepts.

## Version

Introduced in API version 67.0.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** Describes the widget.

### masterLabel

- **Type:** string
- **Required:** No
- **Description:** Represents the name of a widget bundle which is defined when the UiWidgetBundle is created.

### widgetType

- **Type:** string
- **Required:** Yes
- **Description:** Required. Represents the widget type. The only allowed value is `JSON`.

## Declarative Metadata Sample Definition

This `package.xml` file retrieves all the UiWidgetBundle components in an org.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
<name>UiWidgetBundle</name>
    </types>
    <version>67.0</version>
</Package>
```

In the retrieved `.zip` file, each widget is nested under a `uiWidgets` folder.

This example shows the directory structure in the `.zip` file of a widget named `hotelCard`:

```
+--uiWidgets
        +--hotelCard
            +--schema.json
            +--hotelCard.json
            +--hotelCard.uiwidget-meta.xml 
```

Here are the contents of the files in the `hotelCard` directory. This sample code shows the contents of the `schema.json` file.

```
{
  "title": "Hotel Card Widget",
  "description": "Displays hotel information as a visual card",
  "type": "object",
  "properties": {
    "attributes": {
      "lightning:type": "lightning__objectType",
      "properties": {
        "title": {
          "title": "Hotel Name",
          "description": "Primary heading displayed at the top",
          "lightning:type": "lightning__textType"
        },
        "imageUrl": {
          "title": "Image URL",
          "description": "URL of the hotel image",
          "lightning:type": "lightning__urlType"
        },
        "price": {
          "title": "Price Per Night",
          "description": "Nightly rate displayed as currency",
          "lightning:type": "lightning__numberType"
        },
        "description": {
          "title": "Description",
          "description": "Short description of the hotel",
          "lightning:type": "lightning__textType"
        }
      }
    }
  }
}
```

Contents of the `hotelCard.json` file.

```
{
  "type": "lightning__agentforceWidget",
  "contentBody": {
    "widgetBody": {
      "definition": "tile/widget",
      "children": [
        {
          "definition": "tile/card",
          "attributes": {
            "padding": "lg",
            "variant": "default",
            "maxWidth": "full"
          },
          "children": [
            {
              "definition": "tile/image",
              "attributes": {
                "src": "{!$attrs.imageUrl}",
                "alt": "{!$attrs.title}"
              }
            },
            {
              "definition": "tile/text",
              "attributes": {
                "text": "{!$attrs.title}",
                "variant": "h3",
                "weight": "semibold"
              }
            },
            {
              "definition": "tile/text",
              "attributes": {
                "text": "{!$attrs.price}",
                "variant": "body",
                "weight": "medium"
              }
            },
            {
              "definition": "tile/text",
              "attributes": {
                "text": "{!$attrs.description}",
                "variant": "body"
              }
            }
          ]
        }
      ]
    }
  }
}
```

Contents of the `hotelCard.uiwidget-meta.xml` file.

```
<?xml version="1.0" encoding="UTF-8"?>
<UiWidgetBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <masterLabel>Hotel Card</masterLabel>
    <description>Displays hotel information as a visual card.</description>
    <widgetType>JSON</widgetType>
</UiWidgetBundle>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

