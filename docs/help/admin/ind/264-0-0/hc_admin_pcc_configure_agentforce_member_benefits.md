---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bf97068634d4e5a601b401cb7befc1d6d7a796ecbea0b3d90ea40bedcb7fdf3
title: Configure Agentforce for Member Benefits and Eligibility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_configure_agentforce_member_benefits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_configure_agentforce_member_benefits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a67116eb9188b43201ecd2b200a7a23ad9b4863b36fa01b34d229117bc50141a
description: To answer member benefits and eligibility questions in Payer Contact Center, configure the data streams, flows, prompts, and subagent settings that support the Member Coverage Assistance subagent.
products:
  - Health
release: "264"
---
# Configure Agentforce for Member Benefits and Eligibility

To answer member benefits and eligibility questions in Payer Contact Center, configure the data streams, flows, prompts, and subagent settings that support the Member Coverage Assistance subagent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud and Agentforce Employee Agent add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d233662e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d233662e68 ">To configure Agentforce for Member Benefits and Eligibility:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233662e68 ">Contact Center Agent for Health Cloud</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d233662e68 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233662e68 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

The Member Coverage Assistance subagent uses the Fetch Individual Record ID action to invoke the Get Individual ID flow to fetch the individual ID and pass it into the Get Member Coverage Summary action. This action queries and summarizes the member's plans and coverages. The Member Coverage Assistance subagent also passes the individual ID into the Find Specific Member Coverage action, which extracts specific member plan and coverage details based on user context and requests. This action queries member plan and coverage data and returns only the specific information the user requests.

The Member Coverage Assistance subagent also supports picking up limited member information from the background account page and passing the member context into Agentforce when the user prompt doesn't contain member context. Out of the box, this subagent can gather the first name, last name, and date of birth from the background page. To gather data from custom fields, customize this subagent by adding the [Query Records](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&language=en_US) action.

1. Complete the prerequisite steps listed in [Set Up Agentforce for Payer Contact Center](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_agentforce_setup.htm&release=264.0.0&type=5 "To help payer contact center reps deliver efficient member and provider interactions by using Agentforce, enable the required settings and set up Agentforce for Payer Contact Center.").
2. From Setup, in the Quick Find box, enter Contact Center for Health Cloud, and then select **Contact Center for Health Cloud**.
3. Select **Agentforce for Payer Contact Center**.
4. Complete the steps listed in the **Configure Agentforce for Member Benefits and Eligibility** section.
    
    The guided setup links back to this topic for additional details on individual steps.

- **[Configure Data Streams for Member Coverage Objects](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_configure_data_streams_member_coverage.htm&release=264.0.0&type=5)**  
    To define the member coverage data ingested into Data 360, configure member coverage data streams.
- **[Review Payer Contact Center Member Coverage Flows](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_review_member_coverage_flows.htm&release=264.0.0&type=5)**  
    To support payer contact center processes, review and update member coverage flows.
- **[Review Member Coverage Prompts](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_review_member_coverage_prompts.htm&release=264.0.0&type=5)**  
    To support member coverage queries in payer contact center, review the member coverage prompts.
- **[Create a Member Coverage Data Graph](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_data_graph.htm&release=264.0.0&type=5)**  
    To bring together structured data from your member coverage Data Model Objects (DMOs), use the Member Coverage data graph.
- **[Configure the Member Coverage Assistance Subagent and Actions](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_configure_member_coverage_assistance.htm&release=264.0.0&type=5)**  
    To support member coverage query processes, review, configure, and add subagents and actions to your payer contact center agent.