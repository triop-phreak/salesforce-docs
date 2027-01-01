---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40d011b4f4fe00f3140d9e5d82d5b921f7af6e19663684bbd6d38965f8a3a67c
title: Establish a Hierarchy for Your Sales Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/legacy_sales_planning_plans_hierarchies.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.legacy_sales_planning_plans_hierarchies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f056b4a5a4578e72a1e0819a9041c5ea95272b14d0fea1329c3e185887c5ebb1
description: Organize and coordinate your teams’ selling efforts when you specify your plan’s sales hierarchy in business units, sales roles, geographies, or other criteria in Legacy Sales Planning.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Establish a Hierarchy for Your Sales Plan

Organize and coordinate your teams’ selling efforts when you specify your plan’s sales hierarchy in business units, sales roles, geographies, or other criteria in Legacy Sales Planning.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Planning in English only, and only if you have Web Services API enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19326e68">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19326e68 ">To establish hierarchies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19326e68 ">
              <p>Data Pipelines Base User permission set license</p>
              <p>Data Pipelines Base User
                permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Sales Planning permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

The number of nodes that you add within your hierarchy can impact performance. If you plan to add more than 100 nodes within any parent node, test thoroughly for performance issues. For the best performance, add no more than 100 nodes to any parent node.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_important.png)

Important

Feature is scheduled for retirement as of Summer'26. See [Sales Planning version 1 Retirement](https://help.salesforce.com/s/articleView?id=005224374&type=1&language=en_US)

1. Open a sales plan that doesn’t yet include a hierarchy.
2. To import a hierarchy from a CSV file, click **Import**, and then select the file that contains your data having as many as 1,000 hierarchy nodes. Finish the import process, and then skip to step 5.
    
    ![Option to import a CSV file that contains hierarchy data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/sales_planning_hierarchy_create.png)
    
    Or to create a hierarchy from scratch, skip to the next step.
3. Click **Edit Plan**.
4. On the Hierarchy tab, add as many as 1,000 hierarchy nodes to the levels that correspond with your sales structure. Then save your changes.
    
    ![Hierarchy that corresponds with your sales structure](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/sales_planning_hierarchy_create_from_scratch.png)
5. Review and adjust hierarchy items so that they reflect details in your sales structure.
    
    ![Hierarchy that appears on the sales plan](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/sales_planning_hierarchy_create_result.png)
    
    The hierarchy appears on the sales plan.