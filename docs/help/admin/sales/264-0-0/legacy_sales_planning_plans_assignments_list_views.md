---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e6fb7d63b8817b23dcb9848b6286ce1988ecd3be86359425a97acebf3657fe3
title: Show Specific Details when Assigning Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/legacy_sales_planning_plans_assignments_list_views.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.legacy_sales_planning_plans_assignments_list_views.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2029c27daa076783102af63715ba29c7d41349d9850462bfcfd31c2165c5efd1
description: Make informed decisions about assignments when you include the most relevant details in your list views. Add columns that show specific fields based on your assignment objects in Legacy Sales Planning.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Show Specific Details when Assigning Records

Make informed decisions about assignments when you include the most relevant details in your list views. Add columns that show specific fields based on your assignment objects in Legacy Sales Planning.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Planning in English only, and only if you have Web Services API enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d72318e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72318e70 ">To create and modify list views for assignments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72318e70 ">
              <p>Data Pipelines Base User permission set license</p>
              <p>Data Pipelines Base User permission
                set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Sales Planning permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Open your sales plan, and then click **Edit Plan** | **Assignment**.
2. Click **Settings** | **New**. Enter a name for your list view, and then save your changes.
    
    ![New list view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/sales_planning_assignment_list_view_1.png)
3. Click **Settings** | **Select Fields to Display**. Select the fields you want to appear as columns for your new list view, and then save your changes.
    
    ![Available columns for the new list view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/sales_planning_assignment_list_view_2.png)

Text fields appear with numerical values that represent the number of unique values for each node’s records. For example, you select the text field **Account.Industry**. Sales Planning shows a numerical value based on the number of industries represented across all accounts within that node.

![Text field that shows the number of industries represented in the node's accounts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/sales_planning_assignment_list_view_3.png)