---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 302997908dfb11286218226d8d315ca935af7dfc23e95315bc563194e0c8beec
title: Create a Dashboard Page Filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_dash_pages_filter_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_dash_pages_filter_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed6299013570d5972373442a4f2505eab17ac3771962c080efc7c0fe5420c9da
description: You can apply filters to dashboard pages to limit or modify the data in a view. You can filter by a dimension, measurement, or date dimension. Page level filters affect the page and the widgets on the filtered page.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Dashboard Page Filter

You can apply filters to dashboard pages to limit or modify the data in a view. You can filter by a dimension, measurement, or date dimension. Page level filters affect the page and the widgets on the filtered page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Intelligence Reports Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23841e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23841e54 ">To create, edit, and apply filters</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23841e54 ">Create &amp; Edit</td>

          </tr>
        </tbody>
      </table>

1. On the dashboard page, to enter edit mode, click the pencil icon.
2. In the Edit Page pane on the left, click **Page Filters**. Here you can see if there are existing page filters.
3. Click **Add Filter**.
    
    You can add Dimension Filters, Measurement Filters, or both.
    
    - **Dimension Filters** – Allow you to filter by the dimension values and apply the filter to the page. When applying multiple filters to one dimension, you must set an AND/OR conditional operator to dictate the relationship between the different filters. When filtering by a dimension, the two types of filters are:
        - List filtering – The selected dimensions can be included or excluded in the filter:
            
            - **List of** – Filter to include
            - **Not List of** – Filter to exclude
            
            From the dropdown, select the dimension values you want to filter by.
            
            ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)
            
            Note You can apply only one List Filter per dimension. List Filters can be combined with multiple Conditional Filters.
    - **Measurement Filters** – Allows you to filter by the value of the measurement and apply it to the page. For example, you want to be able to see campaigns that have an Email Open Rate of over 75%. Measurement filters are conditional filters, and can only have an ‘AND’ relationship with other filters, both in multiple measurement filters and within a single measurement filter.

**Available Filters** — This table lists the available filtering options:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23841e151">Type</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23841e154">Operator</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23841e157">Comments</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d23841e151 ">Dimension &gt; String/ Link/ Image/Video</td>

              <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d23841e154 ">
                <p>In</p>
                <p>Not In</p>
                <p>Equals</p>
                <p>Not Equals</p>
                <p>Contains</p>
                <p>Not Contains</p>
                <p>Starts with</p>
                <p>Ends with</p>
                <p>Is Empty</p>
                <p>Not Empty</p>
                <p style="margin-bottom:0;">Matches Either</p>
              </td>

              <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d23841e157 ">When In or Not In is selected, a multi-select control appears for the relevant values
                within the selected dimension.</td>

            </tr>
            <tr class="">
              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d23841e151 ">Dimension &gt; Date</td>

              <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d23841e154 ">
                <p>Before</p>
                <p style="margin-bottom:0;">After</p>
              </td>

              <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d23841e157 ">Open a date picker for the input field.</td>

            </tr>
            <tr class="">
              <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d23841e151 ">
                <p>Measurement &gt; Number/ Percentage/ Currency</p>
                <p>Dimension &gt; Number</p>
                <p style="margin-bottom:0;">Measurement &gt; Duration</p>
              </td>

              <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d23841e154 ">
                <p>&gt;</p>
                <p>&gt;=</p>
                <p>&lt;</p>
                <p>&lt;=</p>
                <p>=</p>
                <p>&lt;&gt;</p>
                <p>Is NULL</p>
                <p>Not NULL</p>
                <p>Is NaN</p>
                <p style="margin-bottom:0;">Not NaN</p>
              </td>

              <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d23841e157 ">The input field has a label next to it according to the type of value (%, $ or any
                other currency sign).</td>

            </tr>
          </tbody>
        </table>