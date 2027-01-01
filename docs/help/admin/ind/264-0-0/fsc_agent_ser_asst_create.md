---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 524c540b6e938568597d262d61c6da763856df564dda5b446a8929bf2e112808
title: Create Agent from an Agentforce Banking Service Assistance Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_asst_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b333dd9ad8fa501fc379787623d68e670dae376fb95c007319976b86be14171
description: When clients want to avail common banking services, they raise a service process request with their bank and expect a quick turnaround. By using the prebuilt Banking Service Employee Assistance template, you provide your service reps with an AI assistant built into their flow of work. The AI assistant identifies and executes relevant subagents and actions to help service reps capture details and create a case to fulfill the service request.
products:
  - Financial Services
release: "264"
---
# Create Agent from an Agentforce Banking Service Assistance Template

When clients want to avail common banking services, they raise a service process request with their bank and expect a quick turnaround. By using the prebuilt Banking Service Employee Assistance template, you provide your service reps with an AI assistant built into their flow of work. The AI assistant identifies and executes relevant subagents and actions to help service reps capture details and create a case to fulfill the service request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition. Requires each user to have the Agentforce for Financial Services add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d147080e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d147080e69 ">To set up Banking Service Employee Assistance subagents</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d147080e69 ">Financial Services Cloud Extension OR FSC Service</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d147080e69 ">To use Agentforce Employee Agent</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d147080e69 ">Manage AI Agents and Manage Agentforce Employee Agents</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d147080e69 ">To turn on Banking Service Employee Assistance</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d147080e69 ">Access Banking Service Assistance</td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that you verified the Omnistudio settings.

- [Enable the Omnistudio Metadata setting](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_omnistudio_metadata_api_support.htm&language=en_US).
- [Disable the Omnistudio Managed Package Runtime setting](https://help.salesforce.com/s/articleView?id=xcloud.os_disable_the_managed_package_designer.htm&language=en_US)​.

1. [Set up Einstein generative AI to get access to powerful generative AI features](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US).
2. [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US).
3. Turn on Banking Service Employee Assistance to access the agent template with prebuilt subagents and actions.
    1. From Setup, in the Quick Find box, enter Banking Service Assistance, and then under Agentforce for Financial Services, select **Banking Service Assistance Settings**.
    2. Turn on Banking Service Employee Assistance.
4. If you’re using FSC Standard objects, [enable Financial Account Management Standard Objects](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_financial_account_management.htm&language=en_US).
5. If you’re using FSC Standard objects, [enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&language=en_US) to retrieve real-time account and transaction data from the external core banking system.
6. [Create an Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&language=en_US) by using the Banking Service Employee Assistance template and configure the settings according to your needs.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note Banking Service Employee Assistance agent template and subagents are now available in the New Agentforce Builder.
    
    If you’re creating an agent using the **Create with Gen AI** option, make sure to include Banking Service Employee Assistance subagents.