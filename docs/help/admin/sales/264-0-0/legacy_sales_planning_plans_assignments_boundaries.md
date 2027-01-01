---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bb05b66585a7080a2f5ec197eafc450df19c87f3534708b41125d25cf9edecc
title: Assign Boundaries to Your Reps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/legacy_sales_planning_plans_assignments_boundaries.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.legacy_sales_planning_plans_assignments_boundaries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28727f1d2859fa38cd8738b9fda47ba5e669e6508639cb1512dcb430839696da
description: Keep reps focused on the records that fall within the boundaries that they own. Assign boundaries such as countries, states, or postal codes to your reps in Legacy Sales Planning.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Assign Boundaries to Your Reps

Keep reps focused on the records that fall within the boundaries that they own. Assign boundaries such as countries, states, or postal codes to your reps in Legacy Sales Planning.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Planning in English only, and only if you have Web Services API enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34889e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34889e70 ">To assign boundaries:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34889e70 ">
              <p>Data Pipelines Base User permission set license</p>
              <p>Data Pipelines Base User permission
                set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Sales Planning permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_important.png)

Important

Feature is scheduled for retirement as of Summer'26. See [Sales Planning version 1 Retirement](https://help.salesforce.com/s/articleView?id=005224374&type=1&language=en_US)

1. Open your sales plan, and then click **Edit Plan** | **Assignment**.
2. If you haven’t yet added boundaries, click **Add** next to Boundaries and select the countries and boundaries that best align with your goals. Then click **Add**.
    
    ![Option to add boundaries by country](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/sales_planning_assignment_boundaries_1.png)
    
    The number of boundaries you select in the next step can impact performance. If you plan to include more than 10 boundaries, test thoroughly for performance issues. For the best performance, select fewer than 10 boundaries.
3. Select the boundaries that you want to assign, and then click **Assign**.
    
    The assignment panel appears.
    
    ![Assignment panel and its options for assignment method and priority](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/sales_planning_assignment_boundaries_2.png)
4. Select at least one node. If you select multiple nodes, specify the method and priority for assigning records.
5. Preview the assignments, and then click **Apply**.
    
    Sales Planning assigns boundaries and the records within them to your reps.

#### See Also

- [Data Coverage for Salesforce Maps Products and Sales Planning](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_reference_data_coverage.htm&type=5&language=en_US)