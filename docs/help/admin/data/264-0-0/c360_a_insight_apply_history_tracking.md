---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8a58b1d8c878a105a6f3cf6747ebddd7ba2cc57a5790b2c96aa09f738102e06
title: Track Calculated Insight History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_insight_apply_history_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_insight_apply_history_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f19048d1e04428ae656a3f8f58e77092972e010a2321d0d42afe0b9852afa498
description: When you start history tracking on a calculated insight, Data 360 creates a calculated history insight.
products:
  - Data 360
release: "264"
---
# Track Calculated Insight History

When you start history tracking on a calculated insight, Data 360 creates a calculated history insight.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

1. Go to the **Calculated Insights** list view.
2. Choose an active calculated insight:
    1. From the drop-down arrow, select **Track History**.
    2. Click the calculated insight to go to the record page, and from the drop-down arrow, select **Track History**.
3. Select the **Track history** checkbox.
4. Choose the **Schedule** and **Time** for the calculated insight.
5. Click **Save**.

The list view displays the new calculated history insight with the original source name appended with `History`.

The output for history tracking insights include the `history_capture_ts` timestamp field.

![History tracking output.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_insight_tracking_output.png)