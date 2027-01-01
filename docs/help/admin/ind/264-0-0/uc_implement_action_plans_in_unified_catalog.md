---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ebfafb09a447822071d20cf768242d8d61f1a56bcf7ef3ae5365ffab687b9fdb
title: Add an Action Plan to a Unified Catalog Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/uc_implement_action_plans_in_unified_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.uc_implement_action_plans_in_unified_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6fbc48465ea94c23e489bbe0189337f0f58cf3b0ae209582358284d78180909
description: Create an action plan from a template on an existing Case, Incident, or Service Request record. The action plan provides the assigned team with predefined tasks and deadlines for resolving or fulfilling the request.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add an Action Plan to a Unified Catalog Record

Create an action plan from a template on an existing Case, Incident, or Service Request record. The action plan provides the assigned team with predefined tasks and deadlines for resolving or fulfilling the request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with Unified Catalog and Action Plans.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d6598e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6598e71 ">To configure action plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6598e71 ">
              <p>Action Plans permission set </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6598e71 ">To create tasks in action plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6598e71 ">Service Cloud User</td>

          </tr>
        </tbody>
      </table>

Before adding an action plan to a record, [create an action plan template](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_create_action_plan_templates.htm&type=5&language=en_US) for the applicable process type object and your product’s action plan type, [add tasks and their dependencies to the action plan template](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_add_tasks_to_templates.htm&language=en_US), and [add Action Plans to the record page](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_admin_add_to_fsc_pages.htm&language=en_US).

1. Open the Case, Incident, or Service Request record that you want to associate with an action plan.
2. In the Action Plans component on the record page, click **New Plan**.
3. On the New Action Plan page, enter a name and start date.
4. In the Action Plan Template field, search for and select the template that matches the request.
5. Click **Next**.
6. Review the tasks associated with the action plan, and then save the plan.
    
    The View Task List section in the Action Plans component lists the fulfillment tasks.