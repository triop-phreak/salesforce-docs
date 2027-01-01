---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58db28a9aa986a139a5460a06048f2778d1b16d079ba916b4a4b00195a27eb3b
title: Connect an Employee Agent to Enhanced Web Chat v1
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_deploy_emp_messaging.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_deploy_emp_messaging.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98fd4484e15363fd99d6b2b5f3d41bfb94f5a34c6966427a566a73b7a0534e59
description: Add an Agentforce Employee agent to your Experience Cloud site with Enhanced Web Chat v1.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Connect an Employee Agent to Enhanced Web Chat v1

Add an Agentforce Employee agent to your Experience Cloud site with Enhanced Web Chat v1.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d235968e38">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d235968e41">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d235968e38 ">To build and manage Employee agents:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d235968e41 ">
              <p>Manage AI Agents</p>
              <p dir="ltr">OR</p>
              <p style="margin-bottom:0;" dir="ltr">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin:

- [Give users access to your Agentforce Employee agent](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&release=264.0.0&type=5 "Control user access to specific Agentforce Employee agents with permission sets or profiles. In Agentforce Builder, use the Agent Access page. In the legacy Agentforce Builder, use the Agent Access tab."). Follow the principle of least privilege and assign each user the licenses and permissions necessary to run agent actions.
- [Create an Experience Cloud site](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&language=en_US).
- [Create an Enhanced Chat v1 channel](https://help.salesforce.com/s/articleView?id=service.miaw_quick_start.htm&language=en_US) with your Experience Cloud site's domain.
- [Set up credential-based user verification for your channel](https://help.salesforce.com/s/articleView?id=service.miaw_credential_user_verification_setup.htm&type=5&language=en_US).

You can only deploy Agentforce Employee agents on Enhanced Chat v1 to Experience Cloud sites. Agentforce Employee agents connected to Enhanced Web Chat on Experience Cloud sites run in the context of the logged-in user. Unauthenticated users aren’t currently supported.

1. [Create an inbound Omni-Channel flow and connect it to your Enhanced Chat v1 channel](https://help.salesforce.com/s/articleView?id=service.messaging_routing_flows.htm&language=en_US). Or [route inbound messages directly to your agent](https://help.salesforce.com/s/articleView?id=service.messaging_route_to_agentforce.htm&language=en_US).
    
    If you're using an inbound Omni-Channel flow, enter these field values for the Route Work action.
    
    - Record ID: The recordID variable that you created.
    - Service Channel: Messaging
    - Route To: Select the Agentforce Employee Agent type, and then select your agent's name. If your agent type and name don’t appear, activate your agent, refresh Flow Builder, and try again.
    - A messaging queue. When your inbound Omni-Channel flow can't route conversations to your agent, it sends the conversation to this queue.
    
    You can connect your agent to multiple inbound Omni-Channel flows, but an inbound flow can be connected to only one agent.
2. Open your agent in Agentforce Builder. Save and commit your agent and then select the Messaging connection. Confirm that your inbound Omni-Channel flow appears in the Inbound Routing section of the canvas. If a flow doesn’t appear, activate the flow and refresh the builder.
3. Open your agent in the legacy Agentforce Builder. On the Connections panel, confirm that your inbound Omni-Channel flow appears in the Inbound Routing section of the Messaging connection. If a flow doesn’t appear, activate the flow and refresh the builder.
4. If you don’t have one already, [create and activate an escalation flow](https://help.salesforce.com/s/articleView?id=ai.service_agent_escalation.htm&release=264.0.0&type=5 "When an agent encounters conversations that it can’t resolve, it uses the Escalation subagent to escalate the conversation. In the new Agentforce Builder, you can also run the Escalation subagent using the escalate utility function in Agent Script. Escalation and transferring works differently depending on the agent type and channel. You can customize the experience that customers receive when transferring isn’t possible."). Then add the escalation flow and an escalation message to your agent.
5. When you're ready, activate your agent.
6. [Preview your enhanced web chat setup](https://help.salesforce.com/s/articleView?id=service.miaw_web_test.htm&type=5&language=en_US).
7. [Add your Enhanced Chat v1 deployment to your Experience Cloud site](https://help.salesforce.com/s/articleView?id=service.miaw_deployment_experience_builder.htm&language=en_US). Review and, if necessary, [adjust your site’s security and privacy settings](https://help.salesforce.com/s/articleView?id=experience.networks_security_csp_scriptlevel.htm&type=5&language=en_US).
    
    We recommend setting your security level to Relaxed CSP: Permit Access to Inline Scripts and Allowed Hosts and adding your enhanced service URL to your trusted sites for scripts.
8. Publish your site.