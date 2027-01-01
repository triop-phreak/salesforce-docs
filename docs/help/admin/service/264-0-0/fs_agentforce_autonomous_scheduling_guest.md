---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6286aa31c3040e40dcd9253d12adf322ca9059019c91edf472ac1ee30aac3288
title: (Optional) Set Up Customer-Initiated Scheduling for Prospect Customers in the Legacy Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_agentforce_autonomous_scheduling_guest.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_guest.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c4a4e9a5035a53b1bdd403622e603bbdfee5b00abdd112fc4d8dcc3def93f4b
description: By default, only authenticated customers can use Customer-Initiated Scheduling. You can configure guest user access to let prospect customers schedule appointments without needing a contact record.
products:
  - Field Service
release: "264"
---
# (Optional) Set Up Customer-Initiated Scheduling for Prospect Customers in the Legacy Agentforce Builder

By default, only authenticated customers can use Customer-Initiated Scheduling. You can configure guest user access to let prospect customers schedule appointments without needing a contact record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Field Service and Foundations. Also available with <strong>Einstein 1 Field Service</strong> Edition or <strong>Agentforce 1 Field Service</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d122356e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122356e84 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122356e84 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. Enable guest users from the flow.
    1. In Setup, find and select **Flows**.
    2. Open the **Field Service: Send Verification Code** flow.
    3. Click **Save As New Flow**.
    4. Open the Toolbox.
    5. Open the **enableGuestUser** variable.
    6. Change the default value from **False** to **True**.
        
        ![Guest User enabled](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/agentforce_guest_user.png)
    7. Click **Done**.
    8. Save and activate the flow.
2. Add the subagent.
    1. In Setup, find and select **Agentforce Agents**.
    2. Open your agent.
    3. Click **Open in Builder**.
    4. If you already activated your agent, deactivate it to make changes.
    5. From Subagents, click **New** and select **Add from Asset Library**.
    6. Select the **Contact Creation for Field Service** subagent and click **Finish**.
3. Map the output variables to the context variables.
    1. From Subagents, open the **Contact Creation for Field Service** subagent.
    2. Click **This Subagent’s Actions**.
    3. Open the **Create Contact for Field Service** action.
    4. In the Outputs section, map these variables:
        
        Is Verified to isCustomerVerified
        
        Contact Id to VerifiedCustomerId
4. Add the filter to the action.
    1. In the Contact Creation for Field Service subagent, click the filter icon.
    2. For Assign Filters, select **Verified Email**.
    3. Save your changes.
5. Activate the agent.
6. Add the required permissions. See [Object and Field Permissions](https://help.salesforce.com/s/articleView?id=service.fs_einstein_agentforce_scheduling_perms.htm&release=264.0.0&type=5 "Create and assign permissions to users.") for Customer-Initiated Scheduling.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note The guest user functionality is affected by the org’s [Standard Contact Matching Rule](https://help.salesforce.com/s/articleView?id=sales.matching_rules_standard_contact_rule.htm&type=5&language=en_US), which prevents creating two contact records with the same first name and last name. If you want to allow this behavior, modify the rule. See [Standard Contact Duplicate Rule](https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_standard_contact_rule.htm&type=5&language=en_US).