---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16b7191830e5b7c5ded01fb8aa325ca92ef7b09fef125ccf02ad9363076f7bd0
title: Configure Agentforce for Prior Authorization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_configure_agentforce_prior_auth.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_configure_agentforce_prior_auth.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38776bd61c25a777e3da3ccaf9eb107c90bc2fe6cb316d04a5a9f172ddd9a36f
description: To handle prior authorization questions in Payer Contact Center, configure the data streams, flows, and subagent settings that support the Prior Authorization Assistance subagent.
products:
  - Health
release: "264"
---
# Configure Agentforce for Prior Authorization

To handle prior authorization questions in Payer Contact Center, configure the data streams, flows, and subagent settings that support the Prior Authorization Assistance subagent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud and Agentforce Employee Agent add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d195093e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d195093e68 ">To configure Agentforce for Prior Authorization:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d195093e68 ">Contact Center Agent for Health Cloud</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d195093e68 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d195093e68 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

The Prior Authorization Assistance subagent uses the Find Member action to retrieve the member number from Data 360 by using a combination of the patient's first name, last name, and date of birth. Next, the subagent uses the Fetch Prior Authorization action to retrieve prior authorization (care request) records for a member based on prior authorization ID, claim ID, or member and service details. Then, the subagent uses the Get Prior Authorization Summary action to retrieve and summarize prior authorization (care request) records for a patient based on the prior authorization ID.

1. Complete the prerequisite steps listed in [Set Up Agentforce for Payer Contact Center](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_agentforce_setup.htm&release=264.0.0&type=5 "To help payer contact center reps deliver efficient member and provider interactions by using Agentforce, enable the required settings and set up Agentforce for Payer Contact Center.").
2. From Setup, in the Quick Find box, enter Contact Center for Health Cloud, and then select **Contact Center for Health Cloud**.
3. Select **Agentforce for Payer Contact Center**.
4. Complete the steps listed in the **Configure Agentforce for Prior Authorization** section.
    
    The guided setup links back to this topic for additional details on individual steps.

- **[Configure Data Streams for Prior Authorization Objects](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_configure_data_streams_prior_authorization.htm&release=264.0.0&type=5)**  
    To pull prior authorization data from external systems via a Data Cloud zero copy connection, configure prior authorization data streams.
- **[Review Payer Contact Center Prior Authorization Flows](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_review_prior_auth_flows.htm&release=264.0.0&type=5)**  
    To support payer contact center processes, review and update prior authorization flows.
- **[Configure the Prior Authorization Assistance Subagent and Actions](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_configure_prior_auth_assistance_subagent_and_actions.htm&release=264.0.0&type=5)**  
    To support prior authorization query processes, review, configure, and add subagents and actions to your payer contact center agent.