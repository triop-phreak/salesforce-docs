---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34d42c0041b2d719971984e4aca28575b6db22a102132db5eb1e0a615d59131c
title: Schema File
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/guides/build-rich-ui/hxl-widget-schema.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-schema.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fed083749249de8bfe007d05f959b777fc57f05d368fdbbfe0ba2e810d202923
products:
  - Salesforce Platform
---
# Schema File

The optional `schema.json` file defines the widget's attribute contract. It specifies the attributes and their associated Lightning types that the widget accepts, including display metadata (such as title and description for attribute). The Lightning types determine validation rules and data types for each attribute.

**note:** To use attribute mapping to connect your widget to a Lightning type's dynamic data, include a `schema.json` file. Without it, the widget can only display static, hardcoded values.

The schema file enables:

- Design-time validation of data bindings between Lightning types and Widgets
- Runtime binding of attributes to enable dynamic widget behavior

This table lists the keywords that you can specify for individual widget attributes.

| Keyword          | Description                                                                                                                                                                                                                                                                 |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`          | The display name for the attribute.                                                                                                                                                                                                                                         |
| `description`    | A brief explanation of the attribute's purpose.                                                                                                                                                                                                                             |
| `lightning:type` | The Lightning type reference for the attribute, such as `lightning__textType`, `lightning__numberType`, or `lightning__urlType`. See [Lightning Types Reference](https://developer.salesforce.com/docs/platform/lightning-types/references/lightning-types?meta=undefined). |

This template shows the standard structural composition for defining a widget schema file.

```json
{
  "title": "Widget Schema Title",
  "description": "Description of the widget's attribute contract",
  "properties": {
    "attributes": {
      "type": "object",
      "properties": {
        "Name": {
          "title": "Display Name",
          "description": "Description shown in Widget Builder",
          "lightning:type": "lightning__textType"
        }
      }
    }
  }
}
```

This example shows a `schema.json` configuration file for a hotel card widget, establishing the expected data types and display metadata for the widget attributes.

```json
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
