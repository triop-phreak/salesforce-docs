---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2cf55a582a83675f43fa523ce8c38d3d6d7f46111da476fae324b4b030fa01dc
title: Create an Actionable List from Data 360 Data Model Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/actionable_list_data360_create_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.actionable_list_data360_create_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d8fd707f0408a68563035ae1e89db0e3491b7c915473c07d981269c5c8c9773
description: Select a Data 360 DMO-based actionable list definition and configure the basic list properties. Apply filters to refine the list members based on your business requirements. You can create multiple filters and combine them by using filter logic. Before you create a list, make sure that your Salesforce admin created the Actionable List Definition that you plan to use.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create an Actionable List from Data 360 Data Model Objects

Select a Data 360 DMO-based actionable list definition and configure the basic list properties. Apply filters to refine the list members based on your business requirements. You can create multiple filters and combine them by using filter logic. Before you create a list, make sure that your Salesforce admin created the Actionable List Definition that you plan to use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Clouds that have Industry Sales Excellence and Data 360 licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2111e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2111e59 ">To create and work with actionable lists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2111e59 ">Data 360 User AND Actionable Segmentation List Manager</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Actionable Lists**, and then click **New**.
    
    The Select Data Source window opens with the available data source options.
2. Select **Data 360 data model objects**.
    
    Use Data 360 data model objects to filter directly on DMO fields. Lists built this way aren't bound by the lower list-volume limit that applies to segment-based lists.
3. Click **Next**.
4. Enter a descriptive name for the list.
    
    For example, High-Value Accounts.
5. In the **List Definition** field, search for and select the definition created by your admin.
    
    For example, search for and select Priority Accounts.
6. Click **Next**.
    
    The Actionable List Builder opens in full-page mode. The left panel shows filters with Add Filter Logic and Apply options, and the right panel displays all members with columns from the DMO used by the selected list definition.
7. To filter the list, click **Add Filter**.
8. Select the field that you want to filter by, select an operator, and enter a value.
    
    For example, set the field to **Annual Revenue**, the operator to **Greater than**, and the value to 2,000,000.
9. Click **Apply**.
    
    The Members panel refreshes to show only records that match your filter.
10. To add more filters, click **Add Filter** again, set another field, operator, and value, and then click **Apply**.
11. When you're satisfied with the filtered results, click **Preview & Save**.
12. Review the member count and filter criteria, and then click **Save**.
    
    A view of the list members associated with the actionable list appears on the screen.

For considerations and limitations that apply to lists built from Data 360 data model objects, see [Work with Actionable Lists Created from Data 360 Data Model Objects](https://help.salesforce.com/s/articleView?id=ind.actionable_list_data360_work_with_lists.htm&release=264.0.0&type=5 "Set priority, assign Omniscripts for guided interactions, and assign actionable lists to users to engage with prospects, including existing customers.").