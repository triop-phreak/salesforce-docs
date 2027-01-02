---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b960dd217f9cc66261054e7ac1e07b09e67c95fab88f81e5633197fc622afdf0
title: Widget Configuration File
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/guides/build-rich-ui/hxl-widget-configuration.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-configuration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fdf7f66fd5231faee65dc0e9e1f18831d4fe40f64d975f815dabe98d1135bd26
products:
  - Salesforce Platform
---
# Widget Configuration File

The `{widgetName}.uiwidget-meta.xml` file is a required resource in every widget bundle that specifies the widget type.

This table lists the configuration fields that you specify inside the `{widgetName}.uiwidget-meta.xml` file.

| Field         | Required or Optional | Description                                                                                                                |
| ------------- | -------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `widgetType`  | Required             | The widget implementation type. JSON is currently the only supported widget type and indicates a composition-based widget. |
| `masterLabel` | Optional             | Name for the widget                                                                                                        |
| `description` | Optional             | Description for the widget                                                                                                 |

This code example shows the required configuration structure for a widget configuration file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<UiWidgetBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <masterLabel>Hotel Card</masterLabel>
    <description>Displays hotel information as a visual card.</description>
    <widgetType>JSON</widgetType>
</UiWidgetBundle>
```
