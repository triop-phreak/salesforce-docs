---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 276c2c5e1f0439d82c32f7a222050aa4c4458c3095db83b149caae1c219b62f0
title: Apply a Filter to Your Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_dash_pages_widgets_filter_apply.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_dash_pages_widgets_filter_apply.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a2fbacd647ab23a35f61bdeba3122cc01a165b02050c4dea2763f413b6d7c95
description: The Filters tab allows you to go over all the filters applied to the widget through the page, for example, date filters or top results.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Apply a Filter to Your Widget

The Filters tab allows you to go over all the filters applied to the widget through the page, for example, date filters or top results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Intelligence Reports Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41049e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41049e54 ">To create, edit, and apply filters</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41049e54 ">Create &amp; Edit</td>

          </tr>
        </tbody>
      </table>

To modify a filter, click it.

1. From the widget you want to apply a filter to, make sure that you’re in edit mode.
2. Select the **Filters** tab.
3. To add a filter, click the plus (**+**) icon. You can add Dimension Filters, Measurement Filters, or both:
    
    - Dimension Filters – Allow you to filter by the dimension values and apply the filter to the page. When filtering by a dimension, the two types of filters are:
    - List filtering – The selected dimensions can be included or excluded in the filter:
        - List of – Filter to include
        - Not List of – Filter to exclude
    
    Select the dimension values you want to filter by from the dropdown. You can apply only one List Filter per dimension. List Filters can be combined with multiple Conditional Filters.
    
    Conditional filtering – Filter using logical conditions applied to Dimension values.
    
    - Equals
    - Not Equal
    - Contains
    - Not contains
    
    Select the function you want to filter by, and add the condition. You can apply Multiple Conditional Filters to a Dimension.
4. To edit a filter, click the pencil icon on the filter, and edit as needed.