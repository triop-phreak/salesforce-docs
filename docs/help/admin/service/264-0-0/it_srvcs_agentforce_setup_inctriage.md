---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d38debde3f6e92753f06009b95b6a76c25101f848925f12197fb3fff81d7f24
title: Set Up Automated Incident Triage for IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_agentforce_setup_inctriage.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_setup_inctriage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f07b85117d382730d2081a4e4ad25f263bb6540c255dec3bedaf6dc39661305d
description: Configure incident triage to automatically detect duplicate incidents, identify relationships to active major incidents, find information gaps, and notify employees when incidents are created in your IT service org.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Set Up Automated Incident Triage for IT Services

Configure incident triage to automatically detect duplicate incidents, identify relationships to active major incidents, find information gaps, and notify employees when incidents are created in your IT service org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59260e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>

          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59260e68 ">To manage Agentforce agents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59260e68 ">Agentforce Admin Permission Set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59260e68 ">To view and activate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59260e68 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

## Prerequisites

Complete the required Slack app and agent setup to enable incident triage notifications in Slack.

1. [Configure Employee Service Slack App for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_slack_cnfgr_employee_slackapp.htm&type=5&language=en_US).
    
    The Employee Services Slack app allows employees to interact with IT services directly from their Slack workspace.
2. Make sure to add General Slack subagent to IT Service Employee Agent to receive incident triage related notifications in Slack . See [Add a Subagent to Your Agent from the Asset Library](https://help.salesforce.com/s/articleView?id=ai.agent_topics_add_asset.htm&type=5&language=en_US).

## Configure Automated Incident Triage

Turn on automated incident triage to automatically triage and categorize incidents for prioritization and routing.

1. From Setup, click **Salesforce Go**.
2. Search for and select **Incident Management**.
3. In the Incident Management section, make sure that the Incident Management toggle is on.
4. Turn on **Automatically Triage Incidents**.

## Review and Verify the Incident Triage Flow

Confirm that the Incident Triage record-triggered flow is active and correctly configured to run when incidents are created in your org.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows** under Workflow Services.
2. In the Flow Definitions list, search for triage incident by using the search bar and then open the **Incident Triage** flow.
3. In the Flow Builder, verify the flow start configuration:
    1. Make sure that the Object is set to Incident.
    2. Make sure that the Trigger is set to A record is created.
    3. Make sure that the Optimize for is set to Actions and Related Records.
4. Review the flow logic to confirm these key processing steps are present:
    
    - Find Duplicate Incidents: Searches for existing open incidents with similar characteristics.
    - Detect Major Incident: Evaluates whether the incident qualifies as a major incident.
    - Identify Incident Gaps: Determines missing information or gaps in the incident data.
    - Incident Triage Prompt: Uses AI to generate the triage summary and output.
    - Send Slack Message: Sends triage notifications to a Slack channel.
    - Create Chatter Post: Posts the triage summary to the incident record feed.
    - Send Email to User: Sends an email notification to the incident reporter.
5. Make sure that the flow status shown in the toolbar is Active. If the flow isn't active, click **Activate**.
    
    The Incident Triage flow is active and runs automatically whenever an incident record is created.