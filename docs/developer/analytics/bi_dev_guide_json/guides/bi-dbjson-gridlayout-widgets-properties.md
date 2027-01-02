---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9584140a7429dd15130b0c2383052c70116e10ccf158ea8c5138ec68c371792b
title: widgets Properties
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_json/guides/bi-dbjson-gridlayout-widgets-properties.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-gridlayout-widgets-properties.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d28c129c54c86286ef74e0420b82cd404b30e4b09f53d3c640294bea965aa4af
products:
  - CRM Analytics
---

# widgets Properties

The `widgets` key contains properties that determine the height and width of each widget, and where it's placed on the dashboard layout. Because the Dashboard Designer uses a grid, you specify the properties in terms of rows and columns. For example, you specify the number of columns to determine the width of a widget.

<sfdocstbl><table><col /><col /><col /><thead><tr><th>Property Name</th><th>Type</th><th>Details</th></tr></thead><tbody><tr><td><code>name</code></td><td>String</td><td><p>Internal name of the widget. This name is used to reference the widget in the dashboard JSON. Not included in the Dashboard Designer's user interface.</p></td></tr><tr><td><code>column</code></td><td>Integer</td><td><p>The column number where the widget starts. <code>Column</code> and <code>row</code> specify the top left corner of the widget.</p> <p>If this widget is included in a container, these properties are relative to the container widget.</p> <p>Included in the Dashboard Designer's user interface. Value is determined based on the widget's placement.</p></td></tr><tr><td><code>row</code></td><td>Integer</td><td><p>The row number where the widget starts. <code>Column</code> and <code>row</code> specify the top left corner of the widget.</p> <p>Included in the Dashboard Designer's user interface. Value is determined based on the widget's placement.</p></td></tr><tr><td>colspan</td><td>Integer</td><td>The number of columns that a widget spans—the width of the widget. If the dashboard doesn't have enough columns to accommodate the specified width, then columns are added to the dashboard. Included in the Dashboard Designer's user interface. Value is determined based on the widget's placement.</td></tr><tr><td>rowspan</td><td>Integer</td><td>The number of rows that a widget spans—the height of the widget. If the dashboard doesn't have enough rows to accomodate the specified height, then rows are added. Included in the Dashboard Designer's user interface. Value is determined based on the widget's placement.</td></tr><tr><td><code>widgetStyle</code></td><td>Array</td><td><p>Contains properties that set the border type, border color, and background color. Available for all widgets. Not included in the Dashboard Designer's user interface.</p></td></tr></tbody></table></sfdocstbl>

- **[widgetStyle Properties](https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-gridlayout-widgets-pages-widgetstyle-properties.md)**


    The `widgetStyle` key contains properties that set the border type, border color, and background color of the widget. You can specify these attributes at two levels. To set the default for all dashboard widgets, use the `widgetStyle` field under `gridLayouts`. To set a specific widget, use the `widgetStyle` field under `widgets`. This setting overrides the default settings for all widgets.
