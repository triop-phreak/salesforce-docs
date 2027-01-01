---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 748e38ccae5a45c7e1d4c43d5a6c4e7b5f44b46208f9013935834b5f8d086f42
title: Add Sales Data Component to a Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sales_data_setup_add_component_to_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sales_data_setup_add_component_to_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e72903f0080c4930af53ba49e117f168befcbacacd6ef4e49c08c5d9a158e53
description: Gives your users quick access to their drug distribution data and prescription data by adding the Sales Data component to a record page.
products:
  - Life Sciences
release: "264"
---
# Add Sales Data Component to a Record Page

Gives your users quick access to their drug distribution data and prescription data by adding the Sales Data component to a record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Make sure that the Data Model Object contains the necessary data, including the periods and measures used in the Sales Data reports and charts.

1. On the record page where you want to add the component, click the gear icon, and then select **Edit Page**.
2. From the Components pane, in the Search field, enter **Sales Data**.
3. Drag the Sales Data component from the left pane and place it on the page layout.
4. Edit the properties of the Sales Data component.
    - Select the component in the page layout.
    - For Display Format, select whether you want to show the sales data in a chart, table, or both.
    - For Sales Data Type, select whether you want to show drug distribution data or prescription data on the component.
    - For Alignment Type, select the type of alignment that the sales data is based on.
    - For Time Period, select the time period for which you want to show the sales data.
    - For Time Period Units, select the number of time periods (months or weeks) to show on the chart.
    - For Data Space API Name, enter the name of the data space to get the sales data from.
    - Select the measures that can be applied to the sales data.
    - Select the filters that can be applied to the sales data.
5. Save your changes.
6. Activate the page.