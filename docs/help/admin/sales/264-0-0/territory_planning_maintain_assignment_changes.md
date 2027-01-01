---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9685599375e78de7bfa1b1e4e163b6d1b5e44c38dd26e800b7d31ac007b78b80
title: Preview Changes to Unit Assignments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/territory_planning_maintain_assignment_changes.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.territory_planning_maintain_assignment_changes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f610f8ef582e37d20ae6f5edea33866318a8d3d5efd952416c8367fdafa81162
description: Reassign accounts to meet the changing needs of your business in Territory Planning. When you optimize territories or assign units, review the impact of proposed assignments before committing to them.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Preview Changes to Unit Assignments

Reassign accounts to meet the changing needs of your business in Territory Planning. When you optimize territories or assign units, review the impact of proposed assignments before committing to them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=sales.territory_planning_api_access.htm&amp;type=5&amp;language=en_US" target="_blank">Web Services API enabled</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23093e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23093e77 ">To modify alignment options:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23093e77 ">
              <p>Sales Planning Ops Analyst permission set</p>
              <p>AND</p>
              <p>Query for Datapipelines User for Sales Planning permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">SF Maps Territory Planning for Sales Planning permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Open an alignment, and set the focus.
2. Select territories that you want to optimize or update. As you select the territories, they appear under Selection Summary along with the number of units selected.
    
    ![Selection summary showing territory metrics](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/territory_planning_maintain_assignment_changes_1.png)
3. Optimize territories or assign units. For example, to distribute units equally across territories and see how those changes appear before committing to them, click **Optimize**. Then select **Balance** and click **Next**.
    
    ![Optimize focus based on balance.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/territory_planning_maintain_assignment_changes_2.png)
4. Review the updated metrics under Selection Summary, and then apply those changes.
    
    ![Selection summary showing assignment changes after optimization](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/territory_planning_maintain_assignment_changes_3.png)