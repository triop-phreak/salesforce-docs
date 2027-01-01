---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e1893af8b261c5ab01b6f7121f9fec44f5b58c0b7607762b6c0d3419c752ea5
title: Configure the Data 360 Unified Profile Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_configure_unified_profile_widget.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_configure_unified_profile_widget.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aaf82f69abbd3be18bae380d24e075df681e9056c9c8f09d4b5b0939021624c2
description: The Data 360 unified profile widget allows you to show unified record data from multiple sources, along with summaries and calculated insights.
products:
  - Data 360
release: "264"
---
# Configure the Data 360 Unified Profile Widget

The Data 360 unified profile widget allows you to show unified record data from multiple sources, along with summaries and calculated insights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Data 360 <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d75257e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75257e74 ">To configure the Data 360 unified profile:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75257e74 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you configure the widget:

- make sure that you have Data 360 unified contact points to see and configure the widget
- set up a copy field enrichment for each calculated insight you want to show
- make sure you have permissions for the data space containing the data you want to show
- make sure you have permissions for the unified object and field data you want to show

To view the profile after it's configured, your users need a Data 360 license and access to the configured data space. This configuration doesn’t support control-by-parent. You need explicit object-level access to the engagement objects to view records.

You configure the Data 360 unified profile on a record page in the Lightning App Builder.

1. Go to an Account, Contact, Lead, or Person Account record. From the gear icon menu, select **Edit Page**.
2. Drag the Data 360 unified profile widget to where you want it on the page.
3. From the **Data Space** list, select the data space containing the data to show.
4. For **Unified Data Model Object**, select a unified profile object containing the data to show.
    
    Household unified objects aren’t currently supported.
5. If **Coworker Profile Summary** is visible, select**Show Coworker Profile Summary** to generate a summary for the unified profile.
6. For **Customize Profile**, customize fields and labels.
    
    1. Click **x** on a field to remove it or click **Add Field** to add a new field.
    2. For **Field Name**, select the field to add.
    3. For **Display Label**, enter the field label to show in the component.
    4. For **Icon**, select an icon for the field.
    
    The widget shows up to five contact points.
7. For **Customize Contact**, click **x** on a field to remove it or click **Add Field** to add a new field.
    1. For **Field Name**, select the field to add.
    2. For **Display Label**, enter the field label to show in the component.
    3. For **Icon**, select an icon for the field.
8. For **Customize Insights**, click **x** on a field to remove it or click **Add Field** to add a new field.
    1. For **Calculated Insight Name**, select the calculated insight to add values for.
    2. For **Field Name**, select the field to add.
        
        Only calculated insight fields that have a copy field enrichment appear in this list. To add a field to the list, create a copy field enrichment.
    3. For **Display Label**, enter the field label to show in the component.
    4. For **Icon**, select an icon for the field or add a chart.
    5. To add a chart, select **Add +** to show a chart for the insight value and check **Display with Chart**.
    6. Click **Edit Chart** and select one of three chart types: Big Decimal, Progress Bar, or Gauge Chart.
    7. Click **Save** to add the chart.
9. For **Customize Additional Fields**, click **x** on a field to remove it or click **Add Field** to add five more fields to the widget.
    1. For **Field Name**, select the field to add.
    2. For **Display Label**, enter the field label to show in the component.
    3. For **Icon**, select an icon or add a chart.
10. To filter the data for the unified profile object, add up to two filters. For each filter, select the field to filter on and the filter operator, and then enter the filter value.
11. Click **Done**.
12. In the upper-right corner of the page, click **Save**.
13. To return from the Lightning App Builder, click the back arrow in the upper-left corner of the page.