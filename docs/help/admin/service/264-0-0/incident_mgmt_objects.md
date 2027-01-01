---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5b066eaa53f7a8fea6262b3362ec859b9222df51253801a0d4fd520c1dd0300
title: Customer Service Incident Management Objects and Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/incident_mgmt_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.incident_mgmt_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef075412b17173be5bf8160b3124c6eb1eef2ef68eaaaf0b720594a3a9910332
description: With Customer Service Incident Management your service teams get the tools and workflows they need to provide greater visibility and faster responses to disruptions. Here’s how.
products:
  - Service Cloud
release: "264"
---
# Customer Service Incident Management Objects and Fields

With Customer Service Incident Management your service teams get the tools and workflows they need to provide greater visibility and faster responses to disruptions. Here’s how.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## Customer Service Incident Management Objects

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25170e70">Objects</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25170e73">Service Step</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25170e76">Tools and Capabilities</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e70 ">
                <p>
                  <strong>Incident</strong>
                </p>
                <p style="margin-bottom:0;">Create an incident record to track and identify a disruption that affects a large number
                  of customers.</p>
              </td>

              <td data-label="Service Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e73 ">Identify the issue.</td>

              <td data-label="Tools and Capabilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e76 ">
                <ul>
                  <li><strong>Simplify service visibility.</strong> Empower service and ops teams to work together by
                    using a unified workspace—the Service Console—so everyone has visibility into incident,
                    case, and customer data.</li>

                  <li><strong>Identify major incidents quickly.</strong> Simplify the escalation process with
                    incidents marked as major incidents.</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e70 ">
                <p>
                  <strong>Problem</strong>
                </p>
                <p style="margin-bottom:0;">Create a problem record where managers and experts collaborate on root cause
                  analysis.</p>
              </td>

              <td data-label="Service Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e73 ">Investigate and diagnose the problem.</td>

              <td data-label="Tools and Capabilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e76 ">
                <ul>
                  <li><strong>Track connection to related resources.</strong> Connect problems to affected resources
                    and determine the role of the asset in the incident’s root cause.</li>

                  <li><strong>Leverage community knowledge.</strong> With Knowledge integrated into
                    problems, support reps can search for relevant knowledge articles to quickly
                    solve the problem.</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e70 ">
                <p>
                  <strong>Change Request</strong>
                </p>
                <p style="margin-bottom:0;">After the root cause is identified, create a change or release request record to deploy
                  the fix and resolve the issue.</p>
              </td>

              <td data-label="Service Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e73 ">Implement the solution.</td>

              <td data-label="Tools and Capabilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e76 ">
                <ul>
                  <li><strong>Document and deploy the fix.</strong> Capture the steps to implement the resolution from
                    Slack and get the right approvals to deploy the fix.</li>

                  <li><strong>Dispatch mobile workers with Field Service.</strong> Manage steps for field service
                    techs to take. </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e70 ">
                <p style="margin-bottom:0;">
                  <strong>Change Request</strong>
                </p>
              </td>

              <td data-label="Service Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e73 ">Continuously learn.</td>

              <td data-label="Tools and Capabilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e76 ">
                <ul>
                  <li><strong>Take action on findings.</strong> Update teams about what was fixed and how to prevent
                    similar recurring issues. Create flows to automatically close all related incidents,
                    problems, and cases, and notify affected customers that the issue is resolved.</li>

                  <li><strong>Publish the resolution across channels.</strong> Share knowledge articles about the
                    incident and its resolution on any of your service channels, such as email, messaging,
                    mobile apps, and self-service portals.</li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

## Incident Fields and Components

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25170e243">Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25170e246">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25170e249">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Actions &amp; Recommendations</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Component</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">Displays a list of actions. Shows recommended actions and offers the result from an
              Einstein Next Best Action strategy.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Business Hours</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">Indicates the hours when escalation actions or entitlement processes run on an
              incident.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Category</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">The type of incident. Administrators set field values.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Created By</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">User who created an incident, including creation date and time. This field is read
              only.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Description</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">Description of an incident. This field can store up to 32 KB of data, but only the
              first 255 characters appear in reports.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Detected Date Time</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">The time that the incident was first detected.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">End Date Time</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">The time the incident ended.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Entitlement Name</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">Name of an entitlement added to an incident. Only available if entitlements are set
              up.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Entitlement Process Start Time</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">
              <p>The time the incident entered an entitlement process. If you have Edit permission on
                incidents, you can update or reset the time. When you reset the time:</p>
              <ul>
                <li>Completed milestones aren’t affected</li>
                <li>Incomplete milestones are recalculated based on the new start time</li>
              </ul>
              <p style="margin-bottom:0;">If an entitlement process applies to an incident, this field appears.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Entitlement Process End Time</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">The time an incident exited an entitlement process. If an entitlement process applies
              to a case, this field appears.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Impact</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">The effect or impact of the incident on customer experience and business
              operations.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Incident Closed</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">Indicates that the incident is resolved and completes the pending milestones. Is
              auto-selected when the incident is set to Closed.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Incident Number</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">Unique number assigned to the incident. Numbers start at 1 and are read only, but
              administrators can change the format. Incident numbers often increase sequentially, but
              sometimes they skip numbers in a sequence.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Incident Owner</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">User or queue assigned to own an incident.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Incident Paused</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">Pause an entitlement process on an incident, which sometimes is necessary if you’re
              waiting for a customer’s response. You can pause an entitlement process up to 300 times. If
              an entitlement process applies to an incident, this field appears. </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Incident Paused Since</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">Shows the date and time that an entitlement process was paused on an incident. If an
              entitlement process applies to an incident, this field appears.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Last Modified By</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">User who last updated the incident.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Last Modified Date</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">Date and time that the incident was last modified.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Major Incident</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">Indicates that the incident is widespread and business-critical.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Milestones</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Component</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">Displays all active and completed milestones linked to the incident. A countdown
              appears for active milestones.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Milestone Status</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">A milestone is a step in an entitlement process. If an entitlement process applies to
              an incident, this field appears.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Parent Incident</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">An incident above one or more related incidents in an incident hierarchy.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Priority</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">Priority of an incident as determined by the Urgency and Impact fields. Administrators
              set field values, and each value can have up to 20 characters.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Priority Override Reason</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">The reason a priority should be changed or edited.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Reported Method</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">Indicates how the incident was reported to customer service.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Resolution Date Time</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">Date and time that the incident was resolved.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Resolved By</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">Indicates who resolved the incident.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Start Date Time</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">The time that the incident began.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Status</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">Status of an incident, for example, open or closed. Administrators set field
              values.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Status Code</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">Status of an incident, for example, open or closed. Is dependent on the Status
              field.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Sub-Category</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">The type of incident. One level deeper than Category. Administrators set field
              values.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Subject</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">Brief description of the incident. Subject field is shown on the Incident list view by
              default.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Type</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">Type of incident, for example, question or problem. Administrators set field
              values.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e243 ">Urgency</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e246 ">Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25170e249 ">Urgency of an incident. Administrators set field values, and each value can have up to
              20 characters.</td>

          </tr>
        </tbody>
      </table>

## Problem Fields and Components

  
| Name | Type | Description |
| --- | --- | --- |
| Actions & Recommendations | Component | Displays a list of actions. Shows recommended actions and offers the result from an Einstein Next Best Action strategy. |
| Category | Field | The type of problem. Administrators set field values. |
| Created By | Field | User who created a problem, including creation date and time. This field is read only. |
| Created On | Field | Date and time that the problem was created. |
| Description | Field | Description of a problem. This field can store up to 32 KB of data, but only the first 255 characters appear in reports. |
| Impact | Field | The effect or impact of the problem on customer experience and business operations. |
| Last Modified By | Field | User who last updated the problem. |
| Last Modified On | Field | Date and time that the problem was last modified. |
| Parent Problem | Field | A problem above one or more related problems in a problem hierarchy. |
| Priority | Field | Priority of a problem. Administrators set field values, and each value can have up to 20 characters. |
| Priority Override Reason | Field | The reason a priority should be changed or edited. |
| Problem Number | Field | Unique number assigned to the problem. Numbers start at 1 and are read only. Problem numbers often increase sequentially, but sometimes they skip numbers in a sequence. |
| Problem Owner | Field | User assigned to own a problem. |
| Resolution Date | Field | Date and time that the problem was resolved. |
| Resolved By | Field | Indicates who resolved the problem. |
| Root Cause Summary | Field | Description of the problem resolution or root cause. This field can store up to 32 KB of data, but only the first 255 characters display in reports. |
| Status | Field | Status of a problem, for example, open or closed. Administrators set field values. |
| Status Code | Field | Status of a problem, for example, open or closed. Is dependent on the Status field. |
| Sub-Category | Field | The type of problem. One level deeper than Category. Administrators set field values. |
| Subject | Field | Brief description of the problem. |
| Urgency | Field | Urgency of a problem. Administrators set field values, and each value can have up to 20 characters. |

## Change Request Fields and Components

  
| Name | Type | Description |
| --- | --- | --- |
| Actions & Recommendations | Component | Displays a list of actions. Shows recommended actions and offers that result from an Einstein Next Best Action strategy. |
| Business Justification | Field | Description of the business reason to implement a change. This field can store up to 32 KB of data, but only the first 255 characters display in reports. |
| Business Reason | Field | The business justification theme or type. Administrators set field values. |
| Category | Field | The type of change request. Administrators set field values. |
| Change Request Number | Field | Unique number assigned to the change request. Numbers start at 1 and are read only. Change request numbers often increase sequentially, but sometimes they skip numbers in a sequence. |
| Change Request Owner | Field | User assigned to own a change request. |
| Created By | Field | User who created a change request, including creation date and time. This field is read only. |
| Created On | Field | Date and time that the change request was created. |
| Description | Field | Description of a change request. This field can store up to 32 KB of data, but only the first 255 characters display in reports. |
| End Time (Estimated) | Field | Date and time that the change request is estimated to be implemented. |
| Final Review Notes | Field | Notes left by the change request reviewer. This field can store up to 32 KB of data, but only the first 255 characters display in reports. |
| Impact | Field | The effect or impact of the change request on customer experience and business operations. |
| Impact Analysis | Field | Description of the impact on the business and customer. This field can store up to 32 KB of data, but only the first 255 characters display in reports. |
| Last Modified By | Field | User who last updated the change request. |
| Last Modified On | Field | Date and time that the change request was last modified. |
| Priority | Field | Priority of a change request. Administrators set field values, and each value can have up to 20 characters. |
| Remediation Plan | Field | Description of the steps required to resolve the incident. This field can store up to 32 KB of data, but only the first 255 characters display in reports. |
| Reviewed On | Field | Date and time that the change request was reviewed. |
| Reviewer | Field | User who reviewed the change request. |
| Risk Level | Field | Assessment of the risk involved with the implementation of the change request. Administrators set field values, and each value can have up to 20 characters. |
| Start Time (Estimated) | Field | Estimated date and time that the change request is implemented. |
| Status | Field | Status of a change request, for example, open or closed. Administrators set field values. |
| Status Code | Field | Status of a change request, for example, open or closed. Is dependent on the Status field. |
| Subject | Field | Brief description of the change request. |
| Type of Change | Field | The type of change that must be implemented. Administrators set field values. |
| Work Plans | Component | Displays a list of work plans and their associated work steps from the change request. |