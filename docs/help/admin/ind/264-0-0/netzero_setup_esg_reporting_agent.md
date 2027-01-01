---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c5eb440f9d9426b1c2e0593fff5c62ab6e8306fef54a48e52f5a1e7cbcef538
title: Set Up the ESG Reporting Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_esg_reporting_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_esg_reporting_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c95b33954bbf74172e7c022192415f66e0a12c275e7b30281293e744fc096e4b
description: Configure the ESG Reporting Agent to answer queries and draft text snippets from environmental, social, and governance (ESG) disclosure reports.
products:
  - Net Zero
release: "264"
---
# Set Up the ESG Reporting Agent

Configure the ESG Reporting Agent to answer queries and draft text snippets from environmental, social, and governance (ESG) disclosure reports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d8355e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8355e38 ">To view setup pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8355e38 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8355e38 ">To build Employee agents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8355e38 ">
              <p>Manage AI Agents</p>
              <p>AND</p>
              <p>Manage Agentforce Employee
                Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8355e38 "> To enable Disclosure and Compliance Hub:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8355e38 ">Disclosure and Compliance Hub User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8355e38 ">To enable Einstein for disclosure authoring:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8355e38 ">Use Einstein to Author Disclosures</td>

          </tr>
        </tbody>
      </table>

1. [Set Up Agentforce for Net Zero Cloud](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_agentforce_for_net_zero_cloud.htm&release=264.0.0&type=5 "Enable Agentforce in Net Zero Cloud to create AI-powered virtual agents that assist sustainability managers in getting the information they need, when they need it. Einstein Generative AI for Net Zero Cloud powers these virtual agents, enabling them to answer questions and draft text snippets from environmental, social, and governance (ESG) disclosure reports.").
2. To ingest, harmonize, unify, and analyze streaming and batch data with Salesforce Data 360, [turn on Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US) in your Salesforce org.
3. To ingest content documents added as file attachments so that file-based search works, set up file force in Data 360.
    
    See [Ingest File Attachments from All Salesforce Objects to Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_connect_content_document.htm&language=en_US).
4. [Enable these Disclosure and Compliance Hub settings](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_disclosure_and_compliance_hub.htm&language=en_US).
    - Manage Disclosure and Compliance Hub
    - Einstein for Disclosure Authoring
    - Einstein Search for Disclosures
5. [Create an ESG Reporting agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&language=en_US) from an Agentforce Employee Agent template.
6. Complete your setup and customize the ESG Reporting Agent.
    1. From Setup, in the Quick Find box, find and select **Agentforce Agents**.
    2. Launch your agent in Agentforce Builder.
    3. If your agent is active, [deactivate it](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&language=en_US).
    4. From the sidebar, select **Topics**.
    5. On the Topics panel, click **New**, and then select **Add from Asset Library**.
    6. Select **ESG Reporting**, and then click **Finish**.

ESG Reporting agent is designed to assist in drafting and summarizing text related to an organization’s policies on climate risk mitigation, climate change adaptation, energy efficiency, greenhouse gas removal, and other climate-related impacts, risks, and opportunities. To redirect unanswered conversations to a human representative, [set up an escalation topic](https://help.salesforce.com/s/articleView?id=ai.copilot_topics_ref_escalation.htm&language=en_US).

#### See Also

- [ESG Report Generation with Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_esg_report_generation_using_einstein_generative_ai.htm&language=en_US)