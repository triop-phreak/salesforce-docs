---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e749b1a9f7d62ecae4f72c4edab84b9d9c5f8d8055002e20676be983f362c83
title: Create a Voice-Enabled Field Service Customer-Initiated Scheduling Agent in the New Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_agentforce_autonomous_scheduling_customer_initiated_create_agent_voice_studio.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_customer_initiated_create_agent_voice_studio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4abd530b0f6da15070cc114257350fed9698af7a2382104815c966f827929da9
description: Let customers call in and speak with Agentforce to schedule, reschedule, cancel, or get information about an appointment. For complex requests that can’t be resolved by Agentforce, the conversation is seamlessly escalated to a service rep.
products:
  - Field Service
release: "264"
---
# Create a Voice-Enabled Field Service Customer-Initiated Scheduling Agent in the New Agentforce Builder

Let customers call in and speak with Agentforce to schedule, reschedule, cancel, or get information about an appointment. For complex requests that can’t be resolved by Agentforce, the conversation is seamlessly escalated to a service rep.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Field Service and Foundations. Also available with <strong>Einstein 1 Field Service</strong> Edition or <strong>Agentforce 1 Field Service</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37894e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37894e84 ">To build and manage Service Agents: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37894e84 ">
              <p>Manage Agentforce Service Agents AND Manage AI Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note The Field Service Scheduling Agents setup in Salesforce Go doesn’t currently include the required steps for enabling voice. You can still create your agent using Salesforce Go, and then follow the rest of these steps to enable voice.

1. Complete the [Prerequisites for Autonomous Scheduling](https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_prereq_studio.htm&release=264.0.0&type=5 "Make sure to complete these steps before creating your agents.").
2. Set up a [Customer-Initiated Scheduling Agent](https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_customer_initiated_create_agent_studio.htm&release=264.0.0&type=5 "Create the Field Service Scheduling agent from the template in Agentforce Studio.") in the New Agentforce Builder.
3. Complete the steps in [Connect a Service Agent to Partner Telephony](https://help.salesforce.com/s/articleView?id=ai.agent_connect_telephony_parent.htm&language=en_US&type=5).
4. Complete the steps in [Transfer Conversations from an Agent with an Omni-Channel Flow](https://help.salesforce.com/s/articleView?id=ai.service_agent_escalation.htm&language=en_US&type=5).
5. Define [org-wide email addresses](https://help.salesforce.com/s/articleView?id=sales.orgwide_email.htm&language=en_US&type=5) for user profiles or unmonitored mailboxes and verify domain ownership with DKIM Keys or Authorized Email Domains. See [Considerations for Using Organization-Wide Email Addresses](https://help.salesforce.com/s/articleView?id=sales.emailadmin_orgwide_addresses_considerations.htm&language=en_US&type=5).

Considerations:

- Voice-enabled Customer-Initiated scheduling agents don’t support guest users.
- Conversations with voice-enabled agents don’t appear in the [Agentforce Scheduling Supervisor View](https://help.salesforce.com/s/articleView?id=service.fs_agentforce_supervisor_view_parent.htm&release=264.0.0&type=5 "To make sure Field Service scheduling operations run smoothly, monitor live conversations between AI agents and customers.").
- When using the voice-enabled agent, customers don’t need to provide their email address. The agent automatically sends an email to the customer for verification purposes based on the phone number associated with their contact record.
- The voice-enabled agent is optimized for voice interactions by asking short questions to guide the user to an available time slot instead of giving lists of options.