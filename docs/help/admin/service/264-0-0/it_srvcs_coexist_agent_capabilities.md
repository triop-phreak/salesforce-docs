---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7fe2802c9294c87b1923aa57d14b49eeac850196f4b84e1689dc5377b0c2cf6
title: ServiceNow IT Assistance Agent Capabilities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_coexist_agent_capabilities.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_agent_capabilities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07d768aba00d09493947f931c9dcae3d3e8a31e933006250eba9a84c72af81cd
description: Review the IT help, service request, incident, and approval capabilities available to employees and managers through the ServiceNow IT Assistance Agent.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# ServiceNow IT Assistance Agent Capabilities

Review the IT help, service request, incident, and approval capabilities available to employees and managers through the ServiceNow IT Assistance Agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

Coexist with ServiceNow provides AI actions that connect employee conversations to ServiceNow knowledge, catalog items, incidents, service requests, and manager approvals. The ServiceNow IT Assistance Agent determines which action area applies, preserves the request context when routing the conversation between subagents, and uses the connected employee's identity to run ServiceNow actions.

The ServiceNow IT Assistance Agent provides conversational access to IT help and services in Slack or Microsoft Teams. Employees and managers describe the work they want to complete.

## ServiceNow Access Authorization

The agent checks whether employees have authorized access to ServiceNow. When authorization is needed, the agent provides a sign-in link. Employees follow the link to complete authorization and then return to the conversation to continue their request. The authorization check doesn't sign employees in or grant access.

For action details, see [IT Service | Check External Credential Authorization](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_check_external_credential_authorization.htm&type=5&language=en_US).

## IT Knowledge and Troubleshooting

The agent uses ServiceNow knowledge articles to help employees find answers and troubleshoot IT issues.

For example, an employee who needs help with an IT issue can describe the problem and ask how to resolve it. Employees can find information and troubleshoot an issue without browsing the ServiceNow knowledge base. If the knowledge help doesn't resolve the request, the employee can continue with the agent to find a matching catalog item.

For action details, see [IT Service | Get Eligible External Knowledge Articles](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_get_eligible_external_knowledge_articles.htm&type=5&language=en_US).

## Service Requests and Status Tracking

Employees can describe the hardware, software, or IT access they need. For example, an employee who needs a laptop can ask the agent to find available catalog items and help submit a supported service request. Coexist with ServiceNow supports fulfillment through both Salesforce and ServiceNow, so you can retain ServiceNow catalog items while making selected Salesforce catalog items available.

The agent checks for a matching Salesforce catalog item first. When a configured Salesforce item is available, the request can be fulfilled in Salesforce. If no matching Salesforce item is available, the agent searches the ServiceNow catalog.

Depending on the catalog item, employees complete the request in the conversation or follow a link to a Salesforce flow or ServiceNow form to provide the required details and submit the request.

Employees can also review existing ServiceNow service requests and their requested items, check request status, and list their requests.

Employees can add comments to ServiceNow requested items. Before adding a comment, the agent asks the employee to confirm the requested item and comment.

For action details, see:

- [IT Service | Get Eligible External Service Catalog Items](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_get_eligible_external_service_catalog_items.htm&type=5&language=en_US)
- [IT Service | Create ServiceNow Service Request](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_create_servicenow_service_request.htm&type=5&language=en_US)
- [IT Service | Get ServiceNow Service Request Details](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_get_servicenow_service_request_details.htm&type=5&language=en_US)
- [IT Service | List ServiceNow Service Requests](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_list_servicenow_service_requests.htm&type=5&language=en_US)
- [IT Service | Update Service Request Item](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_update_service_request_item.htm&type=5&language=en_US)

## Incident Reporting and Tracking

An employee whose laptop won't start can describe the issue and ask the agent to create an incident. The agent collects the required information and creates the incident in ServiceNow. Employees can then ask for status updates, review their existing incidents, and add information as the issue progresses.

ServiceNow permissions determine which incident fields employees can change. Updating fields such as priority or state requires the corresponding ServiceNow access.

These capabilities provide conversational access to incident management while ServiceNow remains the system where the incidents are maintained.

For action details, see:

- [IT Service | Create ServiceNow Incident](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_create_servicenow_incident.htm&type=5&language=en_US)
- [IT Service | Get ServiceNow Incident Details](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_get_servicenow_incident_details.htm&type=5&language=en_US)
- [IT Service | List ServiceNow Incidents](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_list_servicenow_incidents.htm&type=5&language=en_US)
- [IT Service | Update Snow Incident](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_update_snow_incident.htm&type=5&language=en_US)

## Approval Review and Decisions

Managers can review pending ServiceNow approvals and approve or reject requests through the agent, without opening ServiceNow to process each approval. For example, a manager can ask which requests are awaiting approval, review an approval and its related requested items, and include a comment when approving the request.

The agent also supports reviewing and updating related ServiceNow request items. Approval decisions and request-item updates are separate operations: the decision addresses the approval, while a request-item update changes the related work record.

For action details, see [IT Service | Get ServiceNow Manager Approvals](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_get_servicenow_manager_approvals.htm&type=5&language=en_US) and [IT Service | Update Manager Approval](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_update_manager_approval.htm&type=5&language=en_US).