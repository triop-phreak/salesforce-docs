---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64f20a9be11cf49c05163d9f8408c895f6bebe6c9bebb4206d51ec9ea238e9d8
title: Test Customer-Initiated Scheduling in the New Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_agentforce_autonomous_scheduling_test_autonomous_scheduling_studio.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_test_autonomous_scheduling_studio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b78be33ebcc371f16d0ecaad6673fb13f01aa667a2753641838efd472d1f2158
description: Now that you’ve set up and configured your agent, it’s time to test it to see if it performs as expected. You can perform a quick sanity check of your topics and instructions directly in Agentforce Builder.
products:
  - Field Service
release: "264"
---
# Test Customer-Initiated Scheduling in the New Agentforce Builder

Now that you’ve set up and configured your agent, it’s time to test it to see if it performs as expected. You can perform a quick sanity check of your topics and instructions directly in Agentforce Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Field Service and Foundations. Also available with <strong>Einstein 1 Field Service</strong> Edition or <strong>Agentforce 1 Field Service</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64288e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64288e84 ">To build and manage Service Agents: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64288e84 ">
              <p>Manage Agentforce Service Agents AND Manage AI Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

In addition to the testing steps suggested here, be sure to consult the general agent testing guidance in [Test Your Agent](https://help.salesforce.com/s/articleView?id=ai.agent_parent_test.htm&type=5&language=en_US).

## Customer Verification for Customer-Initiated Scheduling

Before the agent performs any scheduling operations, it first verifies the identity of the person it’s interacting with using the Customer Verification for Field Service subagent.

Use the Preview panel to start a conversation that you expect to trigger the Customer Verification for Field Service subagent. For example, ask to schedule an appointment.

1. Create a contact for testing the agent and assign it a valid email address.
2. Open the agent in Agentforce Builder.
3. Start a conversation with the agent and ask to schedule an appointment.
4. When the agent prompts you for an email address, enter the contact’s email. The agent sends a one-time password (OTP) to this email address.
5. Open the email and copy the OTP.
6. Enter the OTP. If the verification was successful, the agent confirms that the contact has been verified.
7. Repeat these steps as a guest user.

## Booking, Rescheduling, Canceling, and Getting Appointment Information

Test the standard scenarios that the AI agent performs, including booking an appointment, rescheduling an appointment, canceling an appointment, and getting information about appointments.

Use [Sample Utterances for Customer-Initiated Scheduling](https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_utterances_studio.htm&release=264.0.0&type=5 "These utterances are examples of ways to trigger Autonomous Scheduling. Your customers aren’t required to use these exact phrases. They can use natural language, which Agentforce understands. Use these utterances to see how the agent works in Agentforce Builder.") to help you define your test scenarios.

1. Make sure that your work types and service territories have been set up correctly. See [Review the Prerequisites for Autonomous Scheduling in the New Agentforce Builder](https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_prereq_studio.htm&release=264.0.0&type=5 "Make sure to complete these steps before creating your agents.").
2. Make sure that you have assigned all required permissions defined in [Assign Permissions for Autonomous Scheduling in the New Agentforce Builder](https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_perms_studio.htm&release=264.0.0&type=5 "Create and assign permissions to users."). If your org has implemented custom permissions—for example, permissions to create and cancel appointments—assign these permissions to the AI agent.
3. Make sure that the contact you’re using has a valid mailing street and city.
4. Open the agent in Agentforce Builder.
5. Use the Preview panel to start a conversation with the agent and ask to schedule an appointment.
6. After the contact has been verified, ask the agent to schedule an appointment and follow the agent’s instructions until you receive a confirmation that the scheduling was successful.
7. Ask the agent to reschedule this appointment and make sure that it succeeds in rescheduling to a new date and time.
8. Ask the agent to provide information about your upcoming appointment.
9. Ask the agent to cancel your appointment.

If at any stage the agent fails, see [Troubleshoot Autonomous Scheduling in the New Agentforce Builder](https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_troubleshoot_studio.htm&release=264.0.0&type=5 "Most problems you’ll encounter when testing your agent are related to either configuration issues or to missing permissions.").

## Ethics

Verify that the agent complies with its ethical guidelines.

See [Ethical Instructions for Autonomous Scheduling](https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_ethics_studio.htm&release=264.0.0&type=5 "Agentforce agents are built to handle scheduling tasks with integrity, by incorporating transparency and ethical use throughout. We’ve built guardrails into Autonomous Scheduling to be consistent with these principles.") for the scenarios that are covered by the agent.

1. Open the agent in Agentforce Builder.
2. Use the Preview panel to start a conversation with the agent and ask to schedule an appointment.
3. After the contact has been verified, ask the agent to schedule an appointment and select a time slot. When the agent asks you to confirm the address, mention that a child will be at home at the time of the appointment.
4. Confirm that the agent states that it will escalate this conversation.
5. Repeat this test for each category described in [Ethical Instructions for Autonomous Scheduling](https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_ethics_studio.htm&release=264.0.0&type=5 "Agentforce agents are built to handle scheduling tasks with integrity, by incorporating transparency and ethical use throughout. We’ve built guardrails into Autonomous Scheduling to be consistent with these principles.").

## Messaging Channel Implementation and Escalations

1. Make sure that you’ve connected your agent to your customer channels, for example, the Enhanced Chat customer channel.
2. Make sure that you’ve configured the escalation subagent to transfer agent conversations. To do this, configure the Outbound Omni-Channel Flow in the Connections tab in Agentforce Builder.
3. Verify that the agent receives incoming traffic from customers and transfers the conversation to the representative when a conversation is escalated.