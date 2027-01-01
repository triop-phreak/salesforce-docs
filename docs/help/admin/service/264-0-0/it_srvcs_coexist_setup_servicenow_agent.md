---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3377ecb29fb791d449a37770dfea74e613bd96af5ff4029bb6fced1aa6f8ceed
title: Set Up the ServiceNow IT Assistance Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_coexist_setup_servicenow_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_setup_servicenow_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5969d082019957ee55642c79efc826be45738c9f052ff70b5c2efb7eee1e78ab
description: From Salesforce Go, set up Coexist with ServiceNow to connect ServiceNow, create and activate the ServiceNow IT Assistance Agent, and select service catalog templates to fulfill in Salesforce instead of ServiceNow.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Set Up the ServiceNow IT Assistance Agent

From Salesforce Go, set up Coexist with ServiceNow to connect ServiceNow, create and activate the ServiceNow IT Assistance Agent, and select service catalog templates to fulfill in Salesforce instead of ServiceNow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d92481e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92481e59 ">To build and manage the agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92481e59 ">
              <p>Manage AI Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92481e59 ">To create and edit permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92481e59 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92481e59 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92481e59 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92481e59 ">To select service catalog templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92481e59 ">Unified Catalog Admin permission set</td>

          </tr>
        </tbody>
      </table>

Complete [Configure the Per-User ServiceNow Connection](https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_configure_per_user_servicenow_connection.htm&release=264.0.0&type=5 "As a Salesforce admin, create a per-user ServiceNow credential, grant employees access to it, and create the connection that Coexist with ServiceNow uses."), and turn on Agentforce.

1. From Setup, in the Quick Find box, enter Salesforce Go, and then select **Salesforce Go**.
2. Search for and open **Coexist with ServiceNow**.
3. In the Turn on Coexist with ServiceNow section, turn on **Enable Coexist with ServiceNow**.
4. Next to Manage Coexist with ServiceNow, click **Go to Setup**.
5. Turn on the **IT Service Employee** agent template, and then return to the **Coexist with ServiceNow** page.
6. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)
    
    Note After you connect the ServiceNow instance and deploy the flows, you can't create another connection for Coexist.
    
    On the Coexist with ServiceNow page, connect the ServiceNow instance.
    1. On the Coexist with ServiceNow page, next to Connect to ServiceNow, click **Connect**.
    2. In the **Connect to ServiceNow** modal, select the connection that you created in the Automation app while configuring the per-user ServiceNow connection.
    3. Click **Done**.
        
        Salesforce Go deploys the required integration flows automatically. Deployment can take about 10 minutes. If the flows fail to deploy, keep the existing connection selected and click **Retry** to finish deploying the flows.
    4. To update connection settings or credentials, click **Go to Integrations** in the connection dialog.
7. Next to **Set Up ServiceNow Agent**, click **Configure**, and [create an agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&type=5&language=en_US) from the **ServiceNow IT Assistance** template.
    
    You can create and publish one ServiceNow IT Assistance Agent per Salesforce org.
8. Grant employees access to the agent and its flows.
    1. From Setup, enter Permission Sets in the Quick Find box, and select **Permission Sets**.
    2. Open a custom permission set for Coexist users, or [create a permission set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US).
    3. In the permission set, click **Agent Access**, and then click **Edit**. Move the ServiceNow IT Assistance Agent that you created to **Enabled Agents**, and save your changes.
    4. Return to the permission set overview, click **App Permissions**, and then click **Edit**. Under **Flow and Flow Orchestration**, select **Run Flows**, and save your changes.
        
        If a flow restricts access to enabled profiles or permission sets, also grant access to that flow. See [Limit User Access to Execute Flows](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_security.htm&type=5&language=en_US).
    5. Assign the permission set to the employees who use the agent. Follow the steps in [Assign Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US).
9. Activate the ServiceNow IT Assistance Agent.
    1. Next to Activate ServiceNow Agent, click **Activate**.
    2. Select the agent that you created.
    3. To review or edit the agent in Agentforce Builder, click **Configure Agent**.
    4. Click **Activate Agents**.
10. Configure employee authorization by following the steps in [Configure Employee Authorization for Coexist](https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_configure_employee_authorization.htm&release=264.0.0&type=5 "As a Salesforce admin, configure the employee portal and authorization action so that employees can authorize ServiceNow access from a conversation with the ServiceNow IT Assistance Agent.").
11. To make the agent available to employees, follow the setup steps for the channel that your company uses.
    
    - For Slack, follow the steps in [Connect an Agent to Slack](https://help.salesforce.com/s/articleView?id=ai.agent_deploy_emp_slack.htm&type=5&language=en_US).
    - For Microsoft Teams, follow the employee app setup steps in [Set Up Microsoft Teams For IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_msteams_setup.htm&release=264.0.0&type=5 "Connect Salesforce and Microsoft Teams for your IT services, configure the Teams integration for IT Service, and set up the Salesforce IT Desk and Salesforce IT Service apps.").
12. Select the service catalog templates for items that you want Salesforce to fulfill instead of ServiceNow.
    
    These templates enable Salesforce catalog items. During fulfillment, the agent checks enabled Salesforce catalog items first and searches ServiceNow when Salesforce doesn't have a matching item.
    
    1. Next to Set Up Service Catalog Items, click **Select Templates**.
    2. In **Select Service Catalog Templates**, select the templates for items that you want fulfilled in Salesforce.
    3. Click **Enable Selected**.
13. To configure notification channels and templates in Salesforce, click **Go to Setup** next to **Set Up Notifications**.
    
    For the required Salesforce and ServiceNow configuration, follow the steps in [Set Up Proactive Notifications for Coexist](https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_setup_proactive_notifications.htm&release=264.0.0&type=5 "Configure Salesforce and ServiceNow to notify employees in Slack or Microsoft Teams when ServiceNow records change.").