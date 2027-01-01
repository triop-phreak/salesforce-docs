---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2520ddfe3bbf2a06f03a9d689f6ec074f3c7041e51673e2b79f52e294c0edfe0
title: Permissions for Coexist with ServiceNow in IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_coexist_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 652c01b81f88799220a9d66566fa9a29216988245cca3dcf876348f62d925d6c
description: Assign permissions and permission sets so that employees can use the ServiceNow IT Assistance Agent and authorize access to ServiceNow.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Permissions for Coexist with ServiceNow in IT Services

Assign permissions and permission sets so that employees can use the ServiceNow IT Assistance Agent and authorize access to ServiceNow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

## Custom Permission Sets

Create and assign custom permission sets for agent access, flow execution, and access to the per-user ServiceNow credential.

 
| Access | Permission Set Configuration |
| --- | --- |
| ServiceNow IT Assistance Agent | Grant access through **Agent Access** in a custom permission set. See [Set Up the ServiceNow IT Assistance Agent](https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_setup_servicenow_agent.htm&release=264.0.0&type=5 "From Salesforce Go, set up Coexist with ServiceNow to connect ServiceNow, create and activate the ServiceNow IT Assistance Agent, and select service catalog templates to fulfill in Salesforce instead of ServiceNow.") for the agent and flow access steps. |
| Flow execution | Grant the **Run Flows** app permission. For flows with restricted access, also enable access to the individual flow. See [Limit User Access to Execute Flows](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_security.htm&type=5&language=en_US). |
| Per-user ServiceNow credential | Grant access to the external-credential principal. See [Configure the Per-User ServiceNow Connection](https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_configure_per_user_servicenow_connection.htm&release=264.0.0&type=5 "As a Salesforce admin, create a per-user ServiceNow credential, grant employees access to it, and create the connection that Coexist with ServiceNow uses."). |
| User External Credentials | For per-user credential access, users need Read, Create, Edit, and Delete access to User External Credentials. If their existing access doesn't include these permissions, grant them through a permission set. See [Enable User External Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_user_external_credentials.htm&type=5&language=en_US). |

## Additional Permissions and Permission Sets

Assign these permissions and permission sets to Coexist users:

- Action Plans
- API Enabled
- Context Service Runtime
- Data Cloud User
- Microsoft Teams for IT Services
- NLP Service Read Only
- Prompt Template User
- Rule Engine Runtime
- Slack permset
- Unified Catalog Agent
- Use Proactive Actions for IT Services

To assign permission sets, see [Assign Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US).

## Administrative Access

To configure notifications, admins require the Design Notifications permission. For the Notifications Designer permission set, see [Permission Sets for IT Notifications](https://help.salesforce.com/s/articleView?id=service.it_srvcs_notif_perm.htm&release=264.0.0&type=5 "Assign the Notifications Designer permission set to enable users to define notification triggers, create templates, and select delivery channels.").

To select service catalog templates, assign the Unified Catalog Admin permission set to the admin who performs catalog setup.