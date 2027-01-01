---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 536039efc6bdee8ca2bd03c25af99e7dd61bd669553d21c22ee4885cd56e79b5
title: Turn On Data Pipelines and Set Up Data Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_planning_setup_prepare_data_pipelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_planning_setup_prepare_data_pipelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f317ad5923d7048d8bca4bdb3381512e8b169edca5ff552a67a6fcf596fdbf1
description: Give stakeholders who participate in the planning process authority to create and update key components of Sales Planning through Salesforce Data Pipelines.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Turn On Data Pipelines and Set Up Data Templates

Give stakeholders who participate in the planning process authority to create and update key components of Sales Planning through Salesforce Data Pipelines.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Planning in English only, and only if you have Web Services API enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17336e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17336e70 ">To turn on Data Pipelines and create data templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17336e70 ">Data Pipelines Base User permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_note.png)

Note Turning on Data Pipelines is required only if you’re using the included Data Pipelines licenses that come with Sales Planning. If you plan to use CRM Analytics instead of Data Pipelines with Sales Planning, skip these steps. See [Considerations and Allocations for Permissions and Queries](https://help.salesforce.com/s/articleView?id=sales.legacy_sales_planning_setup_prepare_permission_sets_considerations.htm&release=264.0.0&type=5 "Determine each team member’s level of authority based on their goals and anticipate query allocations in Legacy Sales Planning.").

1. Confirm that you added the Data Pipelines Base User permission set for your Sales Planning users.
    
    See [Assign Licenses and Permissions for Sales Planning](https://help.salesforce.com/s/articleView?id=sales.sales_planning_setup_prepare_permission_sets_assign.htm&release=264.0.0&type=5 "Give teammates the authority to administer sales plans, manage sales plans, design territories, and edit or view specific areas so that they can participate in the end-to-end sales planning process.").
2. From Setup, in the Quick Find box, enter Data Pipeline, and then select **Getting Started**. Turn on **Data Pipeline**.
    
    ![Option to enable Data Pipelines](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/sales_planning_data_pipelines_1.png)
3. Click **Launch Data Manager** | **Data Templates** | **Sales Planning**. Then click **Next**.
4. Enter the name Sales Planning and a description.
    
    ![Option to enable Data Pipelines](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/sales_planning_data_pipelines_2.png)
5. Click **Create**.
    
    Data Pipelines creates an app that lets your stakeholders create and update elements necessary for sales planning processes.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_important.png)
    
    Important Do not modify the default sharing setting for the Sales Planning app. Restricting access prevents users from viewing data in Sales Planning and Territory Planning.

#### See Also

- [App-Level Sharing](https://help.salesforce.com/s/articleView?id=analytics.bi_app_sharing.htm&language=en_US)