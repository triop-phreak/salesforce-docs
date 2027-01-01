---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 028a3ea99eecd0791c25d755d509cf7d4030ab35d97fab369a25334a26d2c55f
title: Setup and Configuration of Banking Service Employee Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_asst_setup_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_setup_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f03fb8e5cc6f8a5a0fac660392c33c283b78c22dfc051cfd46b6c46c2d988f78
description: Automate routine banking services for customer service reps using AI Assistance with conversational capabilities. Use the Banking Service Employee Assistance template of type Agentforce Employee agent to take quick action on service process requests, helping new or less experienced service reps become productive more quickly.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration of Banking Service Employee Assistance

Automate routine banking services for customer service reps using AI Assistance with conversational capabilities. Use the Banking Service Employee Assistance template of type Agentforce Employee agent to take quick action on service process requests, helping new or less experienced service reps become productive more quickly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition. Requires each user to have the Agentforce for Financial Services add-on to access the action.</td></tr></tbody></table>

- **[Authorize Your Users to Use Agentforce Banking Service Employee Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_permission.htm&release=264.0.0&type=5)**  
    Give your service reps access to appropriate fields, subagents, and actions associated with the Banking Service Employee Assistance by assigning permissions to users.
- **[Customize Financial Account and Account Layouts with Source System ID](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_customize_page_layout.htm&release=264.0.0&type=5)**  
    Update the Financial Account page layout to show the Source System ID field for records that exist in the core banking systems. This field shows the ID of the record and determines which account to pull data from in the core banking system. To help users quickly identify which core banking account the Salesforce record represents, add the Source System ID to the account search layout.
- **[Add a Picklist Value for Issued Card Status](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_configure_issued_card_status.htm&release=264.0.0&type=5)**  
    To capture the status of issued cards, such as a debit or credit cards, for card related subagents during agent interactions, add the required picklist values to the Status field for the Issued Card object. Complete this step only if you are using the Financial Account Management standard objects.
- **[Create Agent from an Agentforce Banking Service Assistance Template](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_create.htm&release=264.0.0&type=5)**  
    When clients want to avail common banking services, they raise a service process request with their bank and expect a quick turnaround. By using the prebuilt Banking Service Employee Assistance template, you provide your service reps with an AI assistant built into their flow of work. The AI assistant identifies and executes relevant subagents and actions to help service reps capture details and create a case to fulfill the service request.
- **[Connect Banking Service Employee Assistance to Slack](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_slack.htm&release=264.0.0&type=5)**  
    Expand your service capabilities by connecting Banking Service Employee Assistance to Slack. Banking employees can resolve customer issues in Slack with customer context, relevant knowledge, and actions.
- **[Customize the Case Origin for Banking Service Customer Assistance in Slack](https://help.salesforce.com/s/articleView?id=ind.fsc_service_asst_case_origin.htm&release=264.0.0&type=5)**  
    The Create Case action in the Banking Service Employee Agent subagents for Slack sets the Case Origin to Phone. To show Slack as the origin on these cases, add Slack to the Case Origin picklist, and then update the Data Mappers, Integration Procedures and Flows to pass Slack in the case origin payload.
- **[Banking Service Employee Assistance in Slack Subagents, Data Mappers, and Integration Procedures](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_subagents_datamap_ip.htm&release=264.0.0&type=5)**  
    The Create Case action in the Banking Service Employee Agent subagents for Slack sets the Case Origin to Phone. To show Slack as the origin on these cases, add Slack to the Case Origin picklist, and then update the Data Mappers, Integration Procedures and flows to pass Slack in the case origin payload.