---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6989a9482365075f9a8134173cdc06775d142d6544a93a69393a621c3249d8ef
title: Configure Agentforce for Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_configure_agentforce_claims.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_configure_agentforce_claims.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60069e6c758942dfcf5cd167b66ed139f5b82060a689fc5d95cd3a06fbf4c5f8
description: Configure the data streams, flows, and subagent settings that help Agentforce answer claims questions in Payer Contact Center.
products:
  - Health
release: "264"
---
# Configure Agentforce for Claims

Configure the data streams, flows, and subagent settings that help Agentforce answer claims questions in Payer Contact Center.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud and Agentforce Employee Agent add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d117488e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117488e66 ">To configure Agentforce for Claims:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117488e66 ">Contact Center Agent for Health Cloud</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117488e66 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117488e66 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

The Claims Service Assistance subagent handles both member and provider claim inquiries by reading claim data in real time from external zero copy systems.

For member inquiries, this subagent uses the Find Claims action to retrieve up to five recent claims by member number and service dates. For provider inquiries, this subagent uses the Find Provider Claims action to retrieve up to 20 claims by provider National Provider Identifier (NPI) and service dates. To translate an internal provider account ID into an NPI before running the provider search, the subagent uses the Find Provider NPI By Account action.

After identifying a claim, the subagent uses the Generate Claim Summary action to produce a summary. Generate Claim Summary orchestrates two sub-actions: Find Claim Clinical and Find Claim Payment. These sub-actions return diagnosis, payment, provider, and error details for the claim. The subagent produces both a short summary shown in the summary accordion component and a long-form summary used to answer follow-up questions.

1. Complete the prerequisite steps listed in [Set Up Agentforce for Payer Contact Center](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_agentforce_setup.htm&release=264.0.0&type=5 "To help payer contact center reps deliver efficient member and provider interactions by using Agentforce, enable the required settings and set up Agentforce for Payer Contact Center.").
2. From Setup, in the Quick Find box, enter Contact Center for Health Cloud, and then select **Contact Center for Health Cloud**.
3. Select **Agentforce for Payer Contact Center**.
4. Complete the steps listed in the **Configure Agentforce for Claims** section.
    
    The guided setup links back to this topic for additional details on individual steps.

- **[Configure Data Streams for Claims Objects](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_configure_data_streams_claims.htm&release=264.0.0&type=5)**  
    To pull claims data from external systems via a Data 360 zero copy connection, configure claims data streams.
- **[Review Payer Contact Center Claims Flows](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_review_flows.htm&release=264.0.0&type=5)**  
    To support payer contact center processes, review and update claims flows.
- **[Configure the Claims Service Assistance Subagent and Actions](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_configure_claims_assistance.htm&release=264.0.0&type=5)**  
    To support claim query processes, review, configure, and add subagents and actions to your payer contact center agent.