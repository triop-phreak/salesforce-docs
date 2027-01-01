---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 780d2562314a65d361d71dcdc9c5076fcce3c2c3974a7590eded3b1fc2d4a0cf
title: AI Actions for Calendar Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_agentforce_fulfiller_calendr_mngmnt.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_fulfiller_calendr_mngmnt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f10efe78c840e65a9749d6e615f51c48f9095621a580055914da1e30e0ace7ee
description: IT service desk members can schedule meetings, coordinate calendars, and manage event invitations by using Agentforce in their preferred channel. Streamline meeting coordination by creating events based on attendee availability, adding or removing participants, and handling the complete invitation process to reduce scheduling time and conflicts.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# AI Actions for Calendar Management

IT service desk members can schedule meetings, coordinate calendars, and manage event invitations by using Agentforce in their preferred channel. Streamline meeting coordination by creating events based on attendee availability, adding or removing participants, and handling the complete invitation process to reduce scheduling time and conflicts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

Use actions within the Agentforce conversation flow to schedule meetings, coordinate calendars, and manage event invitations. Agentforce guides users through creating events based on attendee details, adding or removing participants, and coordinating preferred times.

## Identify Meeting Attendees

Here's how a user identifies meeting attendees and retrieves the correct email addresses by using Agentforce. You can also see the action that's triggered in response to the user's input.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107672e85">Instructions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107672e88">Example Utterance or User Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107672e91">Agent response</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107672e94">Standard Action Engaged</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d107672e85 ">Provide the names or partial Email addresses of meeting attendees so that the
              agent can identify and return the correct Email addresses.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d107672e88 ">
              <ul>
                <li>Find the Email addresses for Sarah Chen and Mike Johnson.</li>

                <li>I need to schedule a meeting with Alex Smith.</li>

                <li>Get me the Email for David Park.</li>

                <li>Who is john.doe@company?</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d107672e91 ">The agent searches the directory and returns the correct Email addresses for
              the identified attendees (for example, sarah.chen@company.com,
              mike.johnson@company.com). If multiple matches are found, the agent asks for
              clarification.</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d107672e94 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_identifymeetingattendees.htm&amp;type=5&amp;language=en_US" target="_blank">Identify Meeting Attendees</a></td>

          </tr>
        </tbody>
      </table>

## Schedule Outlook Meeting

Here's how an user schedules a meeting in Outlook by using Agentforce. You can also see the action that's triggered in response to the employee's input.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107672e162">Instructions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107672e165">Example Utterance or User Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107672e168">Agent response</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107672e171">Standard Action Engaged</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d107672e162 ">Provide the meeting details, including attendees, time, and purpose, so that
              the agent can schedule a meeting in the Outlook calendar.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d107672e165 ">
              <ul>
                <li>Set up a call with Sarah and Mike on June 12 at 10 AM.</li>

                <li>Book a call with David on June 30 at 2 PM.</li>

                <li>Schedule a call with Robert and Emma on June 23 at 1 PM.</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d107672e168 ">The agent gathers the required details, confirms the attendees, time, and
              meeting purpose, and schedules the meeting in the Outlook calendar. It provides a
              confirmation with the meeting details. The agent schedules meetings at the exact
              time you provide. It doesn't check attendee availability or suggest alternative time
              slots.</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d107672e171 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_scheduleoutlookmeeting.htm&amp;type=5&amp;language=en_US" target="_blank">Schedule Outlook Meeting</a></td>

          </tr>
        </tbody>
      </table>