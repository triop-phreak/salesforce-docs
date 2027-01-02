---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9eaa5b74b5588849a9f72f0b8c10cb8ca39fe9dd3d7b1955b12d6437e4c27028
title: Change Chart Colors for Dimension Values
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_xmd/guides/concept/bi-xmd-change-chart-colors.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-change-chart-colors.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08a7891069da3e8a6abbc64b3bf0eb3ad08e1657279c00a021cb10d3464fbed5
products:
  - CRM Analytics
---

# Change Chart Colors for Dimension Values

You can customize the colors of dimension values in a stacked bar, stacked column, or stacked waterfall chart. If you specify one measure and two groups, you can also customize the color for donut, funnel, treemap, stacked pyramid, line, and timeline charts.

**note:** The customizations described in this topic can now be configured using the CRM Analytics UI. It is no longer necessary to edit by modifying the XMD file. For the UI instructions, see [Change the Labels and Colors of Dataset Dimension Values](https://help.salesforce.com/articleView?id=bi_datasets_dimension_value_labels_colors_change.htm) and [View and Configure Dataset Columns](https://help.salesforce.com/articleView?id=bi_explorer_dataset_fields.htm)

This example shows a bar chart with default colors.

![Default colors](https://developer.salesforce.com/media/bi_dev_guide_xmd/bi-xmdnocustomcolors.png)

Custom colors are specified in the `chartColor` section of the XMD file. If you have a large XMD file, you can do a text search to find the appropriate `chartColor` section.

For example, the bold text in this XMD snippet shows how to change the colors for the true and false values of the `Stage_IsAdvanced` dimension. The XMD snippet is located in the dimension section of the XMD file.

```nolang
         "conditionalFormatting":{
            "chartColor":{
               "parameters":{
                  "values":[
                     {
                        "formatValue":"#E8963B",
                        "value":"false"
                     },
                     {
                        "formatValue":"#3AE867",
                        "value":"true"
                     }
                  ]
               },
               "referenceField":"Stage_IsAdvanced",
               "type":"categories"
            }
```

Here’s how the color customization appears in the chart.

![Default colors](https://developer.salesforce.com/media/bi_dev_guide_xmd/bi-xmdwithcustomcolors.png)

**See Also**

- [Dimensions and Derived Dimensions in XMD](https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/reference/bi-xmd-reference-dimensions.md)
