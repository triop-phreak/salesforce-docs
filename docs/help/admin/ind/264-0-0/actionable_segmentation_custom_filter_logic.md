---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d2ab458fef439d8871b2a152cf1f82a21d7efdd2a8de27e53fa45f6c233ee21
title: Create Custom Filter Logic and Save as a Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/actionable_segmentation_custom_filter_logic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_custom_filter_logic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e51c2026f058c3329857a65da221b27b8f44005d70502a77ff6db49195961efe
description: Create a custom filter logic to filter dataset records efficiently. Custom filter logic helps you to filter a large dataset of records when creating actionable lists. Save the filters and filter logic as a template to reuse.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Custom Filter Logic and Save as a Template

Create a custom filter logic to filter dataset records efficiently. Custom filter logic helps you to filter a large dataset of records when creating actionable lists. Save the filters and filter logic as a template to reuse.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Clouds that have Industry Sales Excellence and Query for Datapipelines User licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5376e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5376e60 ">To create a custom filter logic:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5376e60 ">
              <p>Actionable Segmentation</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Query for Datapipelines User</p>
            </td>

          </tr>
        </tbody>
      </table>

Before creating filter logic, add filters that specify filtering conditions. When you add a filter, it’s numbered. Your first filter is numbered 1 and your second filter is numbered 2 and so on. Create filter logic using numbered filters.

For example, let’s say you have a dataset of Accounts with fields like City, Annual Revenue, and Asset Under Management, and you’ve created these filters:

- Filter 1: Total deposits greater than $50,000
- Filter 2: Asset Under Management value is greater than US$100000
- Filter 3: Accounts from Los Angeles

These three filters cause your dataset to return Accounts in Los Angeles with total deposits greater than $50,000, and Asset Under Management greater than US$100,000. But what if you want Accounts in Los Angeles AND with annual revenue greater than $50,000 OR Asset Under Management greater than US$100,000? Create a filter logic in the Actionable List Builder page.

1. From the App Launcher, find and select **Actionable List Builder**, and then click **New**.
2. Add the filters and click **Add Filter Logic** (1).
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/images/icon_important.png)
    
    Important Fields of type Date can’t be used in a filter.
    
    ![Add filter logic](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/sales_innovations/images/actionable_segmentation/filter_logic2.png)
3. Enter the filter logic condition (1), and click **Apply** (2). In this example, we’ve added (1 OR 2) AND 3 filter logic condition. Consider these conditions when creating filter logic:
    
    - Use a filter at least one time and only one time in the filter logic.
    - Only AND and OR operators are allowed.
    - Use parentheses when using successive AND and OR operators.
    
    ![apply filter logic](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/sales_innovations/images/actionable_segmentation/filter_logic_1.png)
4. To save these filters and filter logic as a template, click **Save as Template** (1).
    
    ![Save as template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/sales_innovations/images/actionable_segmentation/filter_logic_3.png)
    
    1. Specify a name for the template.
    2. Provide a short description of the filter logic rationale to help other list creators who intend to reuse this template.
    3. Select public or private based on whether you wish to share this template with other list creators or keep it private.
    4. Save the template.
5. Select the records from the filtered list either manually or in bulk and add to the list.