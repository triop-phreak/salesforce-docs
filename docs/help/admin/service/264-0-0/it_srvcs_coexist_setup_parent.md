---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ebb9e4e1810578d64b7120843f6e7000ec778017ff3e66a87d97f718c0572c7
title: Set Up Coexist with ServiceNow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_coexist_setup_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_setup_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37c3c6eb14f7c5aeba5d221aacf6fe4ba6282cdc55061cfdf6843a17eb843cad
description: Set up users, establish per-user connections to ServiceNow, configure the agent, and make ServiceNow data and notifications available to employees.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Set Up Coexist with ServiceNow

Set up users, establish per-user connections to ServiceNow, configure the agent, and make ServiceNow data and notifications available to employees.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

Coordinate setup with your Salesforce admin, ServiceNow admin, and the admin for the Slack or Microsoft Teams channel that your company uses. Arrange the required app approvals and user access before employees start using the agent.

- **[ServiceNow IT Assistance Agent Capabilities](https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_agent_capabilities.htm&release=264.0.0&type=5)**  
    Review the IT help, service request, incident, and approval capabilities available to employees and managers through the ServiceNow IT Assistance Agent.
- **[Permissions for Coexist with ServiceNow in IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_permissions.htm&release=264.0.0&type=5)**  
    Assign permissions and permission sets so that employees can use the ServiceNow IT Assistance Agent and authorize access to ServiceNow.
- **[Configure IP Allowlisting for Coexist with ServiceNow](https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_configure_ip_allowlisting.htm&release=264.0.0&type=5)**  
    Allow connections from Salesforce and Data 360 to your ServiceNow instance. Complete the required IP allowlisting after provisioning and before configuring Coexist connections or the agent.
- **[Set Up Salesforce and ServiceNow Users for Coexist](https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_setup_salesforce_servicenow_users.htm&release=264.0.0&type=5)**  
    For each employee who uses the ServiceNow IT Assistance Agent, verify or create a ServiceNow user and a Salesforce Unified Employee user. Use the same email address on both user records.
- **[Configure the Per-User ServiceNow Connection](https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_configure_per_user_servicenow_connection.htm&release=264.0.0&type=5)**  
    As a Salesforce admin, create a per-user ServiceNow credential, grant employees access to it, and create the connection that Coexist with ServiceNow uses.
- **[Set Up the ServiceNow IT Assistance Agent](https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_setup_servicenow_agent.htm&release=264.0.0&type=5)**  
    From Salesforce Go, set up Coexist with ServiceNow to connect ServiceNow, create and activate the ServiceNow IT Assistance Agent, and select service catalog templates to fulfill in Salesforce instead of ServiceNow.
- **[Configure Employee Authorization for Coexist](https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_configure_employee_authorization.htm&release=264.0.0&type=5)**  
    As a Salesforce admin, configure the employee portal and authorization action so that employees can authorize ServiceNow access from a conversation with the ServiceNow IT Assistance Agent.
- **[Set Up ServiceNow Data Kits for Coexist](https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_setup_servicenow_data_kits.htm&release=264.0.0&type=5)**  
    Deploy the ServiceNow data kits to Data 360 so that the agent can search ServiceNow catalog items and knowledge articles.
- **[Set Up Proactive Notifications for Coexist](https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_setup_proactive_notifications.htm&release=264.0.0&type=5)**  
    Configure Salesforce and ServiceNow to notify employees in Slack or Microsoft Teams when ServiceNow records change.