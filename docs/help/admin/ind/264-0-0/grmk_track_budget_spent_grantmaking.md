---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19296ea57b663c4fbce4480e3e7b596f763a03994d1c224e473dd0b058f5b91b
title: Track Actual Budget Spent in CRM
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_track_budget_spent_grantmaking.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_track_budget_spent_grantmaking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd667ba5916475e90001943bb90b58bf40b8f59b2592e46ebb5dee3f89f8ef1a
description: To track an actual budget spent in Salesforce CRM, use budget allocations.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Track Actual Budget Spent in CRM

To track an actual budget spent in Salesforce CRM, use budget allocations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for Nonprofit Cloud for Grantmaking</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for Public Sector Solutions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11242e87">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11242e87 ">To create and edit budgets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11242e87 ">Read and Edit access for budget management objects</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11242e87 ">to use budgets in Experience Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11242e87 ">
              <p>Grantmaking for Experience Cloud permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">In orgs with
                Budgets set to private, Read access to the any budget records used as a
                template</p>
            </td>

          </tr>
        </tbody>
      </table>

Track budget expenditures with budget allocations. Budget allocations can be related to budgets or to budget category values.

1. From a budget or a budget category value, in the Budget Allocations related list, click **New**.
2. Enter details about the budget allocation.
3. Save your work. To add another allocation, click **Save & New**.

#### See Also

- [_Developer Guide_: Grantmaking and Budget Management Data Model](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud_for_grantmaking_dev_guide.meta/nonprofit_cloud_for_grantmaking_dev_guide/npc_grant_budget_data_model.htm)
- [Add the Budget Component to the Budget Page Layout](https://help.salesforce.com/s/articleView?id=ind.grmk_add_budget_component_to_page_layout.htm&release=264.0.0&type=5 "Help Grantmaking users enter budget category values quickly by adding the Budget component to the budget page layout.")
- [Add Budget Components and Fields to the Application Form Page Layout](https://help.salesforce.com/s/articleView?id=ind.grmk_add_grantmaking_to_application_layout.htm&release=264.0.0&type=5 "Show the Budget component and the Funding Opportunity field on application form record pages.")