---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0bb32eaf3c551a83e7d9eaca0b01295dcec0c4175b9e1aaac88999e39d90933d
title: Set Up the Attendance Management Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_agent_set_up_attendance_management_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_agent_set_up_attendance_management_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0ae3db3bd3d58ddf623fe75db0e82b0b522bda380c70779483ea63789c7af53
description: Set up the Attendance Management Agent so that parents and guardians can resolve their student's absences by phone. Complete these tasks in order. Each task builds on the one before it.
products:
  - Education
release: "264"
---
# Set Up the Attendance Management Agent

Set up the Attendance Management Agent so that parents and guardians can resolve their student's absences by phone. Complete these tasks in order. Each task builds on the one before it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with
                Education Cloud, Einstein for Education Cloud add-on, Data 360, Marketing Cloud Next with the
                Salesforce Message Credits - SMS add-on and at least one Salesforce SMS Code Lease add-on, an
                applicable Salesforce Voice add-on, applicable Agentforce add-on licenses, and Slack. </p>
              <p style="margin-bottom:0;">For
                more support on Marketing Cloud Next, Salesforce Voice, and Agentforce add-on licenses,
                contact your Salesforce account executive.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d172693e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d172693e73 ">To set up the Attendance Management Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d172693e73 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Education Cloud Advanced Academic Operations Admin Access</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d172693e73 ">To set up SMS prerequisites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d172693e73 ">Data Cloud Architect</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d172693e73 ">To send SMS messages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d172693e73 ">
              <p>Marketing Cloud Admin</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Marketing Cloud Manager</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d172693e73 ">To configure inbound call routing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d172693e73 ">The appropriate <a href="https://help.salesforce.com/s/articleView?id=service.afcc_sv_user_perms.htm&amp;language=en_US" target="_blank">Agentforce Contact Center</a> or <a href="https://help.salesforce.com/s/articleView?id=service.voice_setup_assign_permissions.htm&amp;language=en_US" target="_blank">Salesforce Voice</a> permission set</td>

          </tr>
        </tbody>
      </table>

## Prepare Your Org for the Attendance Management Agent

Set up the data and features that the Attendance Management Agent depends on.

1. Set up Attendance Management so that your org creates the attendance entry and attendance source data records that the agent reads and resolves.
    
    Attendance Management doesn't include an app or interface in this release. See [Set Up Attendance](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_attendance.htm&release=264.0.0&type=5 "Define how your institution captures and resolves attendance. Create attendance codes, define an attendance policy, add the sources that capture attendance, and rank how Attendance resolves signals when sources disagree.").
2. Turn on Advanced Academic Operations.
    1. From Setup, in the Quick Find box, find and select **Set Up Education Cloud**.
    2. In the Set Up Academic Operations area, turn on **Advanced Academic Operations**.
3. Create an attendance source type named Parent Voice Call.
    
    The attendance flows look for a source type with this name by default. To use a different name, change the value of the ParentVoiceCallSourceTypeName variable when you configure the attendance flows. If no source type matches, the agent tells the caller that the required attendance source type isn't configured.

## Configure Attendance Flows

The Attendance Management Agent template includes two flows that read and update attendance. Set both flows to run in system mode, and then activate them. You can also change the source type name that the flows look for and add your own caller verification checks.

1. From Setup, find and select **Flows**.
2. Select **EDU Attendance: Get Attendance Information from Incoming Call**.
3. From How to Run the Flow, select **System Context Without Sharing - Access All Data**.
4. If your attendance source type for voice calls has a name other than Parent Voice Call, change the value of the ParentVoiceCallSourceTypeName variable to match.
5. Optionally, to add your own caller verification checks, configure the customInputParameter input variable.
    
    If you use this variable, update your agent configuration to match.
6. Save and activate the flow.
7. From Setup, find and select **Flows**.
8. Select **EDU Attendance: Create Attendance Feedback from Incoming Call**.
9. From How to Run the Flow, select **System Context Without Sharing - Access All Data**.
10. Optionally, to add your own caller verification checks, configure the customInputParameter input variable.
    
    If you use this variable, update your agent configuration to match.
11. Save and activate the flow.

## Configure Agentforce Voice for the Attendance Management Agent

Set up Agentforce Voice so that your org can receive calls from parents and guardians. You connect the calls to the agent when you build it.

1. Enable Salesforce Voice and connect your telephony provider.
    
    Complete the [Agentforce Voice prerequisites](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_setup_prereqs.htm&language=en_US), then follow [Connect a Service Agent to Partner Telephony](https://help.salesforce.com/s/articleView?id=ai.agent_connect_telephony_parent.htm&language=en_US).
2. Open the Agentforce Voice Setup page.
    
    See [Launch Agentforce Voice Setup](https://help.salesforce.com/s/articleView?id=ai.agent_agentforce_voice_setup.htm&language=en_US).
3. Provision the phone number that parents and guardians call.
    
    How you get the number depends on your telephony model: provision a number natively in Salesforce, claim a number in Amazon Connect, or get a number from your partner telephony provider. The number is ready when its status is Live.
4. Create the voice channel that uses the phone number.
5. Turn on call recording.

## Build the Attendance Management Agent

Create the agent from its template, add the action that stores each caller's explanation, activate the agent, and route incoming calls to it.

1. Create the flow that stores each caller's explanation.
    1. Create an autolaunched flow that runs in **System Context Without Sharing - Access All Data**.
    2. Add a text input variable for the caller's feedback.
    3. Add a text collection variable that accepts input and returns output.
    4. Add an assignment that adds the feedback to the collection.
    5. Save and activate the flow.
2. Create the agent from the Attendance Management Agent template.
    
    For agent creation and configuration details, see [Create a Voice-Enabled Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_voice.htm&language=en_US).
3. Select or create the bot user that the agent runs as.
4. Set the agent's name and general settings.
5. Set the agent's voice persona.
6. Create an action named Add Feedback to Collection that calls the flow that stores each caller's explanation.
    
    Map the flow's feedback input to the caller's reason. Map the feedback collection input and output to the caller-reason collection so that the agent keeps every reason from the call.
7. Add the **Add Feedback to Collection** action to the **Attendance Feedback and Resolution** subagent.
    
    This subagent already includes the Get Attendance Info action and the Resolve Attendance Source Data action.
8. Edit the subagent's placeholder instructions so that the agent uses the Add Feedback to Collection action to store each reason that the caller gives.
    
    The placeholder text includes an example.
9. Save the agent, commit the version, and activate the agent.
    
    An agent that isn't committed and active doesn't accept calls.
10. Build the Omni-Channel routing flow from the Voice Calls Routed to Agents and Queues flow template so that incoming calls reach the Attendance Management Agent.
    
    See [Configure Call Routing for Your Agent](https://help.salesforce.com/s/articleView?id=ai.agent_call_routing_escalation.htm&language=en_US).
11. Bind the routing flow to the agent.
    
    See [Add a Telephony Connection](https://help.salesforce.com/s/articleView?id=ai.agent_add_telephony_connection.htm&language=en_US).

## Set Up SMS Notification Prerequisites

Set up the data, sender identity, and content that your org needs before it can text parents and guardians about absences.

For an overview, see [Parent SMS Quick Start](https://help.salesforce.com/s/articleView?id=mktg.mktg_quick_start_parent_sms.htm&language=en_US).

1. Confirm that your org has Marketing Cloud Next and the Salesforce Message Credits - SMS add-on, then enable Marketing Cloud Next.
2. Map the phone number of each parent or guardian to the Formatted E164 Phone Number field on the Contact Point Phone data model object.
3. Configure Data 360 identity resolution so that matching records resolve into a unified individual.
    
    Set your match rules so that the phone number of each parent or guardian resolves to the unified individual that receives the SMS message. See [Configure Data 360 Identity Resolution](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_sms_quick_start.htm&language=en_US).
4. Register an SMS brand, then register an SMS campaign.
    
    See [Request an SMS Brand and Campaign](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_sms_quick_start_request_assets.htm&language=en_US).
5. Request an SMS code with the 10-digit long code type.
    
    After the code is approved, activate it, and then activate **Send and Receive Messages via Flow**.
6. Update your communication subscription to use the SMS code.
    
    Then collect or import opt-in consent for the SMS channel so that the phone number of each parent or guardian is opted in. See [Set Up Receiver Consent](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_sms_quick_start_manage_audience.htm&language=en_US).
7. Create the SMS message that parents and guardians receive.
    
    See [Create the SMS Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_sms_create.htm&language=en_US).

## Send SMS Notifications to Parents and Guardians

Build a flow that texts the parent or guardian when a student's attendance status changes to Absent.

1. Create an Automation Event-Triggered Flow.
2. For the trigger event, select **Prospect, Lead, Contact or Related Record Change**, and then select the attendance entry object.
3. For the related record, select the parent or guardian contact.
4. Set the flow to run when a record is updated and the student's attendance status is **Absent**.
5. Add a **Send SMS Message** element that sends your SMS message to the parent or guardian.
    
    In the element, select your SMS code and your communication subscription.
6. Save and activate the flow.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note A Marketing Cloud problem with the unified individual merge field can stop a customer-built flow from sending the SMS message. When this happens, the cause is the Marketing Cloud merge field, not the flow you built.

## Send Slack Notifications to Faculty

After an absence resolves, a flow notifies the responsible faculty member in Slack.

1. [Connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack).
2. Confirm that each instructor has an employee record linked to their contact.
    
    The faculty flow uses this link to find the instructor's Slack user. You can update your employee creation process if instructors don't have these records. For an example of a customized flow, see [Simplify Employee Record Creation for Faculty](https://help.salesforce.com/s/articleView?id=sfdo.ec_simplify_faculty_employee2_creation.htm&release=264.0.0&type=5 "Customize the Create Employee flow to collect specific information when it creates employee records for faculty. Agent actions use these fields to identify faculty Slack users.").
3. From Setup, find and select **Flows**.
4. Select **EDU Attendance: Send Attendance Feedback to Faculty**.
5. Click **Save As New Flow**, and then enter a label and API name.
    
    This flow runs when an attendance entry resolves. It finds the responsible faculty member's Slack user and sends them a direct message. If your attendance source type for voice calls has a name other than Parent Voice Call, change the value of the ParentVoiceCallSourceTypeName variable in your version to match.
6. Activate your version of the flow.