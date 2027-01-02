---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6d8150e74973a0679ce8187f5d713202f2b6088b15dbf1363c79b4aca9a9b2d
title: widget Properties
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_json/guides/bi-dbjson-widgets-parameters.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-widgets-parameters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f9e3dc6f1f625e9e77abbf20a8401bac5f35bfbae943dcdbd41b9f9f4efa367
products:
  - CRM Analytics
---

# widget Properties

The `widgets` key defines all widgets that are available in the dashboard. It contains a separate node for each widget. Each widget appears in all layouts to which it’s added. The properties available for each widget depend on the widget type. For example, a chart widget has the `legend` property, but a text widget doesn’t.

| Property Name | Description                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `parameters`  | Widget parameters vary depending on the type of widget and, if applicable, type of chart. The `step` element defines the step attached to a widget. For detailed information about different widget parameters, see [parameters Properties](https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-widgets-parameters-properties.md).                                                                                                                                    |
| `type`        | The widget type specifies one of the other supported widget types. The value of this field must be a string.<ul><li>`chart`</li><li>`comparetable`</li><li>`container`</li><li>`dateselector`</li><li>`globalfilters`</li><li>`filterpanel`</li><li>`image`</li><li>`link`</li><li>`listselector`</li><li>`number`</li><li>`pillbox`</li><li>`rangeselector`</li><li>`table`</li><li>`text`</li><li>`valuestable`</li></ul> |
