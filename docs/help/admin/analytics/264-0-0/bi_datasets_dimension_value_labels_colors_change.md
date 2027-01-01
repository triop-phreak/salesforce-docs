---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ddc92b1ff9d120641e7ec779851c386f300c625608bb8159f31b11a55475162
title: Change the Labels and Colors of Dataset Dimension Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_datasets_dimension_value_labels_colors_change.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_datasets_dimension_value_labels_colors_change.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79a6510a2a3de89812a0ccfd6085d6d24aa41fb359b95c08dbd1d152bd39461d
description: Change the display labels and default colors of dimension values to make them easier to understand and spot. The modifications don’t alter the underlying data stored in the dataset or the API names of the columns. The changes affect only the appearance in the user interface.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Change the Labels and Colors of Dataset Dimension Values

Change the display labels and default colors of dimension values to make them easier to understand and spot. The modifications don’t alter the underlying data stored in the dataset or the API names of the columns. The changes affect only the appearance in the user interface.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

Because these changes are done at the dataset level, the changes affect all charts and tables that use this dimension.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note You can override the default colors for a specific chart or table by setting conditional formatting in the widget properties.

1. To change colors or labels for all charts that use a selected dimension, click **Fields** while exploring a dataset as a lens.
    
    ![The Fields option appears next to the dataset label.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_datasets_pick_default_fields.png)
2. Click the dropdown arrow next to the dimension, and select **Edit Values**.
    
    ![Edit Values option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_datasets_dimension_edit_values.png)
3. To change the color, click the square icon on the right (1) and select the color (2).
    
    ![You can change the color of dimension values.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_datasets_dimensiont_color_change.png)
4. To change the label, click the text box and enter a new label.
    
    ![You can change the label of dimension values.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_datasets_dimension_label_change.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note The previous steps also apply to lenses and dashboards based on Data 360 objects.

If you change the colors of dimension values, the color doesn’t appear in a chart until you set up conditional formatting on the column in the chart’s widget properties. For more information, see [Automatically Highlight Data with Conditional Formatting](https://help.salesforce.com/s/articleView?id=analytics.bi_chart_conditional_formatting.htm&type=5&language=en_US)