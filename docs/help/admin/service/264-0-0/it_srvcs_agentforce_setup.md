---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cdf67e4c0511c31e9c9d8ff65519897d37ae28acae3817d55e7826b572d7c8d
title: Set Up Agentforce for IT Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_agentforce_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 193e2dfd945a1a9a48960f9516f35c10e246a20b20631ca68685c848d748ed8e
description: Enable the required settings and create agents for your employees and IT team using the templates.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Set Up Agentforce for IT Service

Enable the required settings and create agents for your employees and IT team using the templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67427e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67427e70 ">To enable Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67427e70 ">Manage AI Agents AND the required permissions for your agent type OR Customize
              Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note

Standard Agentforce agent templates for IT Service don't currently support engagement through Email, WhatsApp, Facebook Messenger, or Web Chat. While you can configure these digital engamement channels for other employee service workflows, AI-driven actions are limited to supported interfaces such as the portal, Slack, and Teams.

- **[Permission Sets for IT Fulfillers and Employees](https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_permsets.htm&release=264.0.0&type=5)**  
    Review the required permissions for your employees and IT teams to use IT Service.
- **[Prerequisites to Set Up Agentforce for IT Service](https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_setup_prereqs.htm&release=264.0.0&type=5)**  
    Complete the required setup tasks before configuring Agentforce for IT Service. Enable Einstein Generative AI and Agentforce, deploy the data kit, Configuration Management Database (CMDB), and manage search indexes.
- **[Additional Settings for IT Service Agents](https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_setup_config_deplmnt_channels.htm&release=264.0.0&type=5)**  
    Deploy the IT Service Employee and Fulfiller agents to the employee portal, Slack, and Microsoft Teams. Optimize agent performance and task resolution by creating a data foundation that includes knowledge articles, SLA data, and swarming data.
- **[Search Indexes for IT Service](https://help.salesforce.com/s/articleView?id=service.it_srvcs_serch_indxs_agntfrc.htm&release=264.0.0&type=5)**  
    Configure search indexes for IT Service to help IT support reps efficiently find data and resolve issues. The search indexes are used by Agentforce during chat conversations and proactive assistance to retrieve accurate and relevant results quickly.
- **[Create and Configure the IT Service Employee Agent](https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_setup_emplye_agent.htm&release=264.0.0&type=5)**  
    Create and configure the IT Service Employee agent to help employees troubleshoot IT issues, submit service requests, create incidents, and track tickets. The agent configuration includes enabling the agent template, and mapping catalog items to specific subagents for predictable responses.
- **[Create and Configure the IT Service Fulfiller Agent](https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_setup_fulfiler_agent.htm&release=264.0.0&type=5)**  
    Create and configure the IT Service Fulfiller agent to help IT teams manage incidents, problems, change requests, and releases. Activate the template and add custom subagents and actions as required. Enable proactive assistance to help IT team manage the service lifecycle. Agent actions use customizable search to find similar incidents, problems, change requests, and knowledge articles.
- **[Create and Configure Specialized Agents from Templates](https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_superagent_set_up.htm&release=264.0.0&type=5)**  
    Create and configure specialized agents from agent templates to support your Agentforce Employee Agent for specific IT services. The agent configuration includes selecting templates, assigning agent names, and providing a company description. Then refine subagents and actions, and activate agents to go live for your employees.
- **[Set Up Automated Incident Triage for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_setup_inctriage.htm&release=264.0.0&type=5)**  
    Configure incident triage to automatically detect duplicate incidents, identify relationships to active major incidents, find information gaps, and notify employees when incidents are created in your IT service org.
- **[Set Up Agentforce to Draft Knowledge Articles for IT Service](https://help.salesforce.com/s/articleView?id=service.it_srvcs_knwldg_gen_agent_setup.htm&release=264.0.0&type=5)**  
    Add the Knowledge Article Creation Using Templates subagent to an employee agent so IT fulfillers can draft knowledge articles in a conversation. The subagent uses active Knowledge Generation prompt templates to ground articles on incidents, problems, and change requests.