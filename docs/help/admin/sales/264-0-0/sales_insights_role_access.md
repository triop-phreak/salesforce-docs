---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d444e66aaaaa8f1d70409109eb12a16b5c44d8629ce6f46b53bb793c70d1d45d
title: Add Row-Level Security with a Data Governance Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_insights_role_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_insights_role_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 469f9546092b9f4e337ee4af6566af95e643666d40b00b66cb8d015144b88810
description: Before you set up Sales Insights, you must create a role hierarchy to define your sales teams and the data each role can access. Review the example pages for how to configure policies.
products:
  - Sales Cloud
release: "264"
---
# Add Row-Level Security with a Data Governance Policy

Before you set up Sales Insights, you must create a role hierarchy to define your sales teams and the data each role can access. Review the example pages for how to configure policies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales in <strong>Max Edition</strong> and <strong>Agentforce 1 Edition</strong>, or with Agentforce for Sales Add-On license in <strong>Core</strong>, <strong>Advanced</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20495e80">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20495e80 ">To set up Sales Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20495e80 ">Sales Insights Admin</td>

          </tr>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20495e80 ">To manage Sales Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20495e80 ">Data Cloud Architect (or System Administrator)</td>

          </tr>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20495e80 ">To use Sales Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20495e80 ">Tableau Next Limited Consumer and Data Cloud User</td>

          </tr>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20495e80 ">To manage and use Sales Insights in companion orgs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20495e80 ">Tableau Next Limited Consumer and Data Cloud One User</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_important.png)

Important For more detailed information about creating role-based access for Data 360 objects, see [Create a Record-Level Policy in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_create_rls_policy.html&language=en_US) .

- **[Row-Level Security Example Based on Record Ownership](https://help.salesforce.com/s/articleView?id=sales.sales_insights_record_ownership.htm&release=264.0.0&type=5)**  
    This policy ensures that a user can only view records (for example, Opportunities) that they’re explicitly designated as the owner of.
- **[Row-Level Security Example Based on Role Hierarchy](https://help.salesforce.com/s/articleView?id=sales.sales_insights_role_hierarchy.htm&release=264.0.0&type=5)**  
    This policy leverages the Salesforce Role Hierarchy to allow managers/supervisors to view not only their own records but also the records belonging to their subordinates. This capability uses the specialized hierarchy operator in Data 360.
- **[Row-Level Security Example Based on Manager Hierarchy](https://help.salesforce.com/s/articleView?id=sales.sales_insights_manager_hierarchy.htm&release=264.0.0&type=5)**  
    This policy is used in organizations where reporting structure is managed by a specific Manager field rather than the formal Role Hierarchy. This also relies on the specialized hierarchy operator.