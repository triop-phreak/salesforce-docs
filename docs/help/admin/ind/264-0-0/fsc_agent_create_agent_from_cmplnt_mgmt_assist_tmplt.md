---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da887aac781f0265a549be906be324a4eefce9a67de3cc3a291ec6b734a55158
title: Create an Agent from the Complaint Management Assistance Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_create_agent_from_cmplnt_mgmt_assist_tmplt.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_create_agent_from_cmplnt_mgmt_assist_tmplt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50042a875ad12f77868f47c9eac3f48ecb3cbfd626ebc01cf49d9127b5a339db
description: When customers face issues with financial products or services, they submit complaints and expect a timely, fair resolution. By using the prebuilt Complaint Management Assistance template, you provide your complaint handlers with an AI assistant built into their flow of work. The AI assistant identifies and executes relevant subagents and actions to help complaint handlers investigate historical records, generate audit-ready resolution notes, and draft customer responses.
products:
  - Financial Services
release: "264"
---
# Create an Agent from the Complaint Management Assistance Template

When customers face issues with financial products or services, they submit complaints and expect a timely, fair resolution. By using the prebuilt Complaint Management Assistance template, you provide your complaint handlers with an AI assistant built into their flow of work. The AI assistant identifies and executes relevant subagents and actions to help complaint handlers investigate historical records, generate audit-ready resolution notes, and draft customer responses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition. Requires each user to have the Agentforce for Financial Services add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d267089e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d267089e71 ">To set up Complaint Management Assistance subagents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d267089e71 ">Financial Services Cloud Extension OR FSC Service</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d267089e71 ">To use Agentforce Employee Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d267089e71 ">
              <p>Manage AI Agents</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Agentforce Employee Agents</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Set up Einstein generative AI to get access to powerful generative AI features](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US&type=5).
2. [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US&type=5).
3. [Create an Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&language=en_US&type=5) by using the Complaint Management Assistance template in the New Agentforce Builder.
    
    If you’re creating an agent with the Create with Gen AI option, make sure that you include the Complaint Handling subagent.