---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ab36dc38b3a3b81ce2db53b9ccf57ec64484e63ae48274fe089b2d1d91215c6
title: Change Display Labels for Dataset Fields and Values
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_xmd/guides/concept/bi-xmd-change-labels.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-change-labels.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1ef8d67e914f5a9596baeccad3a97f1670dac2b9905c4c082c88a3e66e9adf7
products:
  - CRM Analytics
---

# Change Display Labels for Dataset Fields and Values

When you change display labels for fields and values, the changes affect only the appearance in the UI. The changes don’t alter the underlying data stored in the dataset or the API names of the fields.

**note:** The customizations described in this topic can now be configured using the CRM Analytics UI. It’s no longer necessary to change the XMD file. For the UI instructions, see [Change the Labels and Colors of Dataset Dimension Values](https://help.salesforce.com/s/articleView?id=bi_datasets_dimension_value_labels_colors_change.htm) and [View and Configure Dataset Columns](https://help.salesforce.com/s/articleView?id=bi_explorer_dataset_fields.htm).

You can customize display labels for:

- Dimensions, derived dimensions, measures, and derived measures.
- Values in dimensions and derived dimensions.

Consider these limitations:

- You can’t customize date labels.
- XMD doesn't update formatting for fields that are controlled by user input or context. Formatting can only be applied to a static or preset value.

The following sample chart shows field names and values as they’re stored in the dataset. ![Default colors](https://developer.salesforce.com/media/bi_dev_guide_xmd/bi-xmdnocustomlabels.png)

Custom display labels for dimension field values are specified in the `members` section of the XMD file within the section you’re modifying (such as `dimensions`). If you have a large XMD file, you can do a text search to find the appropriate `members` section.

For example, the bold text in this XMD snippet shows how to change the labels for two values of the `StageName` field.

```nolang
"field":"StageName",
         "members":[
            {
               "label":"Closed (Lost)",
               "member":"Closed Lost"
            },
            {
               "label":"Closed (Won)",
               "member":"Closed Won"
            }
         ],
```

Here’s how the label customizations appear in the chart.

![Default colors](https://developer.salesforce.com/media/bi_dev_guide_xmd/bi-xmdcustomlabels.png)

**See Also**

- [Dimensions and Derived Dimensions in XMD](https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/reference/bi-xmd-reference-dimensions.md)
- [Measures and Derived Measures in XMD](https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/reference/bi-xmd-reference-measures.md)
