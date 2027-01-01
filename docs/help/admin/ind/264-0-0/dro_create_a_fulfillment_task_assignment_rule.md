---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a94eb3b72beef7c406de2884a779a2c0ec12641a55f9dd6139ab456b3a64ec1
title: Create a Fulfillment Task Assignment Rule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_create_a_fulfillment_task_assignment_rule.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_create_a_fulfillment_task_assignment_rule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b72778ca5dde98755451d285a37370587ffcabb828f1d62f10c9be150594bf09
description: Create reusable rules to automatically assign manual tasks to users based on the criteria and conditions defined in the rule.
products:
  - Revenue Cloud
release: "264"
---
# Create a Fulfillment Task Assignment Rule

Create reusable rules to automatically assign manual tasks to users based on the criteria and conditions defined in the rule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94007e43">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94007e43 ">To create a fulfillment task assignment rule:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94007e43 ">
              <p>Fulfillment Designer</p>
              <p>OR</p>
              <p style="margin-bottom:0;">DRO Admin User</p>
            </td>
          </tr>
        </tbody>
      </table>

Dynamic Revenue Orchestrator applies the rule and assigns the task to a person based on the matching source in the step definition, step assignment method, results of the applied conditions, and priority of the rule.

1. From the App Launcher, find and select **Fulfillment Task Assignment Rules**.
2. Click **New**.
3. Enter a unique name for the assignment rule.
4. Select a source for the task assignment.
5. Select **User** or **Queue** as the destination, and then search for and select the user or queue that you want to assign the task to.
6. Enter a priority value for the rule to run. Rules execute in order from lowest to highest priority. For example, a rule with priority 1 runs before a rule with priority 2.
7. Select the step assignment method to be used when you assign the task to a user.
8. Save your work.
    - To save the rule and see the details pane for the rule, click **Save**.
    - To save the rule and then define when the rule runs during fulfillment, click **Save & Add Condition**.

- **[Define the Conditions for a Fulfillment Task Assignment Rule](https://help.salesforce.com/s/articleView?id=ind.dro_define_conditions_for_a_fulfillment_task_assignment_rule.htm&release=264.0.0&type=5)**  
    Optionally, set up the conditions that must be met for the assignment rule to run.