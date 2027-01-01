---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b497323e378aad9ba9475e8951ecda5af78bc2225965df0cc324a9587cb13f6b
title: Turn On Features to Manage Fallout and Service Level Agreements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_turn_on_features_to_manage_fallout_and_service_level_agreements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_turn_on_features_to_manage_fallout_and_service_level_agreements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46568ffd776c8cd48ee8dd3044743985fc62f00cdb1bbb2c0a1bf16946831863
description: Turn on features to manage failed or late fulfillment steps.
products:
  - Revenue Cloud
release: "264"
---
# Turn On Features to Manage Fallout and Service Level Agreements

Turn on features to manage failed or late fulfillment steps.

### Required Editions

[Turn On Dynamic Revenue Orchestrator](https://help.salesforce.com/s/articleView?id=ind.dro_turn_on_dynamic_revenue_orchestrator.htm&release=264.0.0&type=5 "You must turn on Dynamic Revenue Orchestrator so that your org is prepared to use it for fulfillment.")

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110934e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110934e78 ">To turn on Fallout and SLA features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110934e78 ">System Administrator profile</td>

          </tr>
        </tbody>
      </table>

To use the features that help you manage fallout and SLAs (Service Level Agreements), Dynamic Revenue Orchestrator (DRO) must set up certain decision tables. When you turn on the features, DRO sets up those tables automatically. To turn on fallout and SLA features, you must have permissions to create Decision Tables. See: [Create a Decision Table](https://help.salesforce.com/s/articleView?id=ind.task_decision_table_create.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Fallout and SLA Settings and select it.
2. Switch on **Fallout** and **Service Level Agreement**.

[Configure Fallout Rules](https://help.salesforce.com/s/articleView?id=ind.dro_configure_fallout_rules.htm&release=264.0.0&type=5 "Configure rules for how Dynamic Revenue Orchestrator (DRO) handles callouts and auto tasks that fail. Specify how often they're retried, at what intervals, and which queue they go to if they fatally fail.") or [Configure Fulfillment Step Jeopardy Rules](https://help.salesforce.com/s/articleView?id=ind.dro_configure_fulfillment_step_jeopardy_rules.htm&release=264.0.0&type=5 "Configure the rules that determine when a fulfillment step is considered to be in jeopardy, and when it's considered late.")

#### See Also

- [Configure Fulfillment Step Jeopardy Rules](https://help.salesforce.com/s/articleView?id=ind.dro_configure_fulfillment_step_jeopardy_rules.htm&release=264.0.0&type=5 "Configure the rules that determine when a fulfillment step is considered to be in jeopardy, and when it's considered late.")
- [Configure Fallout Rules](https://help.salesforce.com/s/articleView?id=ind.dro_configure_fallout_rules.htm&release=264.0.0&type=5 "Configure rules for how Dynamic Revenue Orchestrator (DRO) handles callouts and auto tasks that fail. Specify how often they're retried, at what intervals, and which queue they go to if they fatally fail.")