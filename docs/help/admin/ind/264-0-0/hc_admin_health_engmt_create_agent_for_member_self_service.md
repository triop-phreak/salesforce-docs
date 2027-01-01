---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f88c185d8dc1bff6afb0fec383cceae841477369ac34e91e59d53f36eb3015d
title: Create an Agent for Health Engagement Patient and Member Self-Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_health_engmt_create_agent_for_member_self_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_engmt_create_agent_for_member_self_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62bd3d4f7504dfe23f45d02f9dcebc290c7f5b4c708e1fd3b607cbffe925acdb
description: Use the Agentforce Service Agent template to create an agent that patients and members can use to complete self-service tasks. Add specific subagents to the agent to help members search for in-network providers, check their health plan benefits, and access their health history.
products:
  - Health
release: "264"
---
# Create an Agent for Health Engagement Patient and Member Self-Service

Use the Agentforce Service Agent template to create an agent that patients and members can use to complete self-service tasks. Add specific subagents to the agent to help members search for in-network providers, check their health plan benefits, and access their health history.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35726e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35726e68 ">To create an agent</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35726e68 ">
              <p>Manage AI Agents </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35726e68 ">To add Agent topic to Agent: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35726e68 ">
              <p>Manage AI Agents AND Manage Agentforce Default Agent</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Create an agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_setup.htm&language=en_US) based on the Agentforce Service Agent template.
2. In Agentforce builder, [add these subagents](https://help.salesforce.com/s/articleView?id=ai.agent_topics_add_asset.htm&type=5&language=en_US) from the asset library to the agent.
    - [Provider Network Search and Queries](https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_engmt_subagent_prvd_directory.htm&release=264.0.0&type=5 "Answers provider network and discovery questions using FHIR-aligned, CMS-compliant APIs to deliver accurate, conversational, and interoperable experiences across portals and contact centers.")
    - [Member Data Queries](https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_engmt_subagent_member_data_queries.htm&release=264.0.0&type=5 "Answers member data questions using PDex FHIR-aligned, CMS-compliant APIs to deliver accurate, conversational, and interoperable experiences across portals.")
3. [Activate the agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&type=5&language=en_US).
4. Save your changes.

- **[Subagent: Provider Network Search and Queries](https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_engmt_subagent_prvd_directory.htm&release=264.0.0&type=5)**  
    Answers provider network and discovery questions using FHIR-aligned, CMS-compliant APIs to deliver accurate, conversational, and interoperable experiences across portals and contact centers.
- **[Subagent: Member Data Queries](https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_engmt_subagent_member_data_queries.htm&release=264.0.0&type=5)**  
    Answers member data questions using PDex FHIR-aligned, CMS-compliant APIs to deliver accurate, conversational, and interoperable experiences across portals.
- **[Subagent: Drug Coverage Inquiry](https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_engmt_subagent_drug_coverage_enquiry.htm&release=264.0.0&type=5)**  
    Answers plan-level drug formulary questions using PDex FHIR-aligned, CMS-compliant APIs. Members get coverage, alternatives, authorization rules, and cost-tier details from public formulary data.