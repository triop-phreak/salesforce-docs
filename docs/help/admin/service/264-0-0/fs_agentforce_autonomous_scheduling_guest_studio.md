---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64d70f9799681cdb0c34bb99359e37d7bd3541692be4a3100e7030c4cce9c2b2
title: (Optional) Set Up Customer-Initiated Scheduling for Prospect Customers in the New Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_agentforce_autonomous_scheduling_guest_studio.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_guest_studio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c61681c3f3cc0727f47afb16520973f19a668902283eae3147f7b1cd832ff976
description: By default, only authenticated customers can use Customer-Initiated Scheduling. You can configure guest user access so that prospect customers can schedule appointments without a contact record.
products:
  - Field Service
release: "264"
---
# (Optional) Set Up Customer-Initiated Scheduling for Prospect Customers in the New Agentforce Builder

By default, only authenticated customers can use Customer-Initiated Scheduling. You can configure guest user access so that prospect customers can schedule appointments without a contact record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Field Service and Foundations. Also available with <strong>Einstein 1 Field Service</strong> Edition or <strong>Agentforce 1 Field Service</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d44668e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44668e84 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44668e84 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note If you selected to allow guest users as part of the Salesforce Go setup, all of these steps are already completed and you can skip to [connecting the agent to your messaging channel](https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_customer_initiated_setup_messaging_channel_studio.htm&release=264.0.0&type=5 "Now that you’ve created your agent, you’re ready to connect it to your messaging channel."). If you’re building this agent manually, follow these steps.

1. Enable guest users from Agentforce Builder.
    1. From the App Launcher, find and select **Agentforce Studio**, and then click **Agents**.
    2. Open the agent that you created.
    3. In the Script mode in Agentforce Builder, search for this phrase:
        
        enableGuestUser: mutable boolean = False
    4. Set the value to True.
2. Add the required permissions. See [Object and Field Permissions](https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_perms_studio.htm&release=264.0.0&type=5 "Create and assign permissions to users.") for Customer-Initiated Scheduling.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note The guest user functionality is affected by the org’s [Standard Contact Matching Rule](https://help.salesforce.com/s/articleView?id=sales.matching_rules_standard_contact_rule.htm&type=5&language=en_US), which prevents creating two contact records with the same first name and last name. If you want to allow this behavior, modify the rule. See [Standard Contact Duplicate Rule](https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_standard_contact_rule.htm&type=5&language=en_US).