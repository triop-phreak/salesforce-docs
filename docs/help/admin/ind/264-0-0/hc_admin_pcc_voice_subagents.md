---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64bafc6df8ffe04b8394458282fd1504a988c81e543baac257e4daf7fc5a3cbb
title: Set Up the Health Contact Center Assistant Subagents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_voice_subagents.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_voice_subagents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8be3ef0d784de09cfce71552be5ba6570da6cce51d2c4ae8d030e767b7f78082
description: To help the Health Contact Center Assistant agent access data and act on records in your org, set up Data 360 and then configure the agent's subagents.
products:
  - Health
release: "264"
---
# Set Up the Health Contact Center Assistant Subagents

To help the Health Contact Center Assistant agent access data and act on records in your org, set up Data 360 and then configure the agent's subagents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud and Agentforce Employee Agent add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d212952e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d212952e71 ">To turn on Data 360:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d212952e71 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d212952e71 ">To manage subagents and actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d212952e71 ">Manage AI Agents AND the required permissions for your agent type</td>

          </tr>
        </tbody>
      </table>

The Health Contact Center Assistant agent uses five subagents to handle caller requests. Each subagent covers a distinct domain, and Data 360 provides the unified data that the agent draws on across all five. Complete Data 360 setup first, and then configure each subagent and its actions.

1. [Turn on Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US&type=5).
    
    Data 360 provides the unified customer data that the Health Contact Center Assistant subagents query at runtime.
2. Configure the Contact Center Identity Verification Subagent.
3. [Configure the Claims Service Assistance Subagent and Actions](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_configure_claims_assistance.htm&release=264.0.0&type=5 "To support claim query processes, review, configure, and add subagents and actions to your payer contact center agent.").
4. [Configure the Prior Authorization Assistance Subagent and Actions](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_configure_prior_auth_assistance_subagent_and_actions.htm&release=264.0.0&type=5 "To support prior authorization query processes, review, configure, and add subagents and actions to your payer contact center agent.").
5. [Configure the Provider Network Search Subagent and Actions](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_configure_the_provider_network_search_subagent.htm&release=264.0.0&type=5 "To support provider network query processes, review, configure, and add subagents and actions to your payer contact center agent.").
6. Configure the General FAQ subagent.
    
    The General FAQ subagent answers member plan and coverage questions from a data library that your org sets up. Set up the data library, confirm that the subagent's actions are active, and confirm that the subagent is associated with your contact center agent.

#### See Also

- [Configure Verification Fields](https://help.salesforce.com/s/articleView?id=ind.fsc_identity_verification.htm&type=5&language=en_US)