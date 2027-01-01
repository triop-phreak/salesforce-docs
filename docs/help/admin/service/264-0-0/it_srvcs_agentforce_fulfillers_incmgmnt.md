---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6510317f168be5d1dd5fc5482f95dd236dc3506dbaa6af3b3cbe8186434a148b
title: AI Actions for Incident Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_agentforce_fulfillers_incmgmnt.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_fulfillers_incmgmnt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d6e5b35f8cb9d5a92191ce1a959ca1e0117ff8cb30d3d61fa2ac9787f161b80
description: Accelerate incident resolution and improve accuracy by using incident actions. Fulfillers and managers can use incident actions to track and resolve issues efficiently throughout the incident lifecycle.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# AI Actions for Incident Management

Accelerate incident resolution and improve accuracy by using incident actions. Fulfillers and managers can use incident actions to track and resolve issues efficiently throughout the incident lifecycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Update an Issue

When a VPN connection failure is reported, an incident fulfiller takes ownership and starts investigating the issue.

Here’s how an incident fulfiller finds and updates an incident record using Agentforce.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29657e82">Instructions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29657e85">Example Utterance or User Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29657e88">Agent response</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29657e91">Standard Action Engaged</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e82 ">Verify the key fields and priority of the incident.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e85 ">
              <ul>
                <li>Can you check the priority of this incident and suggest changes?</li>

                <li>Does this incident have the correct priority?</li>

                <li>Is the priority assigned to this incident appropriate?</li>

                <li>Should the priority of this incident be updated?</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e88 ">The agent displays the key attributes of the incident (for example, category:
              Network (VPN), priority: high, status: new, SLA: 2 hours remaining).</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e91 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_checkincidentattributes.htm&amp;language=en_US" target="_blank">Check Incident Attributes</a></td>

          </tr>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e82 ">Instruct the agent to update one or more fields with new values.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e85 ">
              <ul>
                <li>Update the priority of the incident</li>

                <li>Update the status of the incident</li>

                <li>Change the incident status</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e88 ">The agent updates the record status to In Progress and confirms the
              change.</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e91 "><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_update_record.htm&amp;type=5&amp;language=en_US" target="_blank">Update Record Fields</a></td>

          </tr>
        </tbody>
      </table>

## Investigate and Resolve an Issue

To manage incidents related to VPN connection failures, incident fulfillers use Agentforce to capture key findings, such as summaries, root causes, resolutions, and post-incident reviews.

Here’s how an incident fulfiller investigates and resolves issues using Agentforce.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29657e191">Instructions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29657e194">Example Utterance</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29657e197">Agent response</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29657e200">Standard Action Engaged</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e191 ">Generate an overview of an incident by using incident record and attached files
              where an employee’s laptop has a corporate VPN connection issue.</td>

            <td data-label="Example Utterance" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e194 ">
              <ul>
                <li>Summarize this incident for me.</li>

                <li>Give me a summary of the incident.</li>

                <li>Briefly explain the incident.</li>

                <li>Give me a summary of the incident and its impact.</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e197 ">The agent generates an incident summary by analyzing incident record and
              attached files (for example, reported by: Sarah, issue: high-priority VPN connection
              failure (Error 720), attached screenshot confirms an authentication method mismatch,
              impact: high, status: new, awaiting investigation).</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e200 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_summarizeincident.htm&amp;language=en_US" target="_blank">Summarize Incident</a></td>

          </tr>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e191 ">Find and link to other incidents or records related to this issue to understand
              its scope.</td>

            <td data-label="Example Utterance" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e194 ">
              <ul>
                <li>Find related records to this incident.</li>

                <li>Are there other similar incidents to this incident?</li>

                <li>Locate related records associated with this incident.</li>

                <li>Show me problems related to this incident.</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e197 ">The agent finds 22 related incidents with error 720 from the last 48 hours and
              suggests linking them to track a wider issue.</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e200 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_associaterelatedrecordsforincident.htm&amp;language=en_US" target="_blank">Associate Related Records For
                Incident</a></td>

          </tr>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e191 ">After investigating an incident, draft a root cause summary by using incident
              record and attached files.</td>

            <td data-label="Example Utterance" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e194 ">
              <ul>
                <li>Create RCA for this issue.</li>

                <li>Create a root cause analysis for this issue.</li>

                <li>Generate the root cause analysis.</li>

                <li>Perform RCA for this issue.</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e197 ">The agent analyzes the linked incident and its attached files to draft a root
              cause summary. The root cause summary identifies an incompatibility issue between
              the latest OS security patch and the corporate VPN client. The attached client log
              confirms the repeated handshake failures immediately after the patch installation
              timestamp.</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e200 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_createincidentrootcausesummary.htm&amp;language=en_US" target="_blank">Create Incident Root Cause Summary</a></td>

          </tr>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e191 ">Generate a potential resolution for the VPN issue based on historical data,
              incident record and attached files.</td>

            <td data-label="Example Utterance" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e194 ">
              <ul>
                <li>How could I solve this incident</li>

                <li>Can you suggest ways to solve this issue</li>

                <li>Can you suggest ways to solve this incident</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e197 ">The agent reads the attached files, which help in understanding the incident
              and proposing the resolution, identifies the specific error shown (for example, VPN
              Error 720), and finds a relevant knowledge article (KA-0001) from a past incident.
              It then proposes a fix, which is to uninstall the incompatible VPN client and
              install the updated version from the Software Center.</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e200 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_proposeresltionsumryincdnt.xml.htm&amp;language=en_US" target="_blank">Propose Resolution Summary For
                Incident</a></td>

          </tr>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e191 ">Evaluate if VPN connections that keep failing after company OS updates are
              worth creating a problem record to fix the problem and prevent future
              problems.</td>

            <td data-label="Example Utterance" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e194 ">
              <ul>
                <li>Does problem need to be created?</li>

                <li>Should a problem record be created for this incident?</li>

                <li>Is it necessary to create a problem for this incident?</li>

                <li>Is creating a problem record required for this incident?</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e197 ">The agent analyzes recent incidents and recommends creating a problem record
              based on the findings (for example, 22 related VPN incidents in the last 48 hours,
              all linked to a recent OS update). It then suggest to create a problem record and
              associate it with the relevant incidents.</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e200 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_evaluateprblmcreationreqmt.htm&amp;language=en_US" target="_blank">Evaluate Problem Creation
                Requirement</a></td>

          </tr>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e191 ">
              <div>
                <p>After resolving an incident, draft a summary of the steps taken to fix the VPN connectivity issue
                  by using incident record and attached files.</p>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Incident fulfillers copy the
                      resolution summary generated by Agentforce and paste it into the resolution
                      summary field before marking the incident as resolved or closed. This step
                      updates the incident record with a clear summary of the resolution.</div>
                  </div>
                </div>
              </div>
            </td>

            <td data-label="Example Utterance" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e194 ">
              <ul>
                <li>Draft a resolution summary for this incident detailing the steps taken.</li>

                <li>Summarize the resolution process based on all actions performed.</li>

                <li>Create a concise resolution summary for this incident.</li>

                <li>Generate a final resolution summary using the steps taken.</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e197 ">The agent generates a resolution summary by analyzing the recorded steps and
              attached files. The summary states that updating the VPN client resolved the issue.
              The attached screenshot confirms the client version change and the attached log
              showing a successful handshake after the update.</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e200 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_createincdtresltionsumry.htm&amp;language=en_US" target="_blank">Create Incident Resolution Summary</a></td>

          </tr>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e191 ">At any point in the incident life cycle fulfillers or managers can summarizes
              multiple incident records based on a certain time and status criteria. This gives a
              consolidated view for trend analysis and finding common problems.</td>

            <td data-label="Example Utterance" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e194 ">
              <ul>
                <li>Summarize incidents from the past 10 days</li>

                <li>Summarize open or closed incidents from the last 25 days.</li>

                <li>Tell me about incidents from last 3 weeks.</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e197 ">The agent summarizes incident trends for the specified period (for example,
              time frame: September 1–11, 2025, total incidents: 84 (65 closed, 10 in progress, 9
              new), top trend: 15 incidents related to VPN connection failures). </td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e200 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_summarizemultipleincidents.htm&amp;language=en_US" target="_blank">Summarize Multiple Incidents</a></td>

          </tr>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e191 ">Generate a post-incident review (PIR) for stakeholders after an incident is
              resolved by using incident record and attached files. Include timeline, root cause
              analysis, and preventive measures.</td>

            <td data-label="Example Utterance" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e194 ">
              <ul>
                <li>Generate a Post Incident Report.</li>

                <li>Draft a PIR for the incident.</li>

                <li>Create a closure report for this incident.</li>

                <li>Prepare a PIR for the incident.</li>

                <li>Prepare a closure report.</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e197 ">The agent generates a structured post-incident review (PIR) for VPN Error 720
              using data from the incident feed, resolution notes, swarm data, SLAs, and attached
              files. The report documents the timeline from the initial report, the user impact,
              the OS patch conflict root cause (confirmed by the attached client log showing
              handshake failures), and preventive testing measures. After populating the PIR
              field, the agent prompts you to review or edit the draft.</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e200 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_generatepostincidentreview.htm&amp;type=5&amp;language=en_US" target="_blank">Generate a Post-incident Review</a></td>

          </tr>
        </tbody>
      </table>

## Collaborate and Communicate on an Issue

Agentforce helps incident fulfillers or managers handle major incidents by enabling swarms in Slack, summarizing record channels, and drafting professional updates via email, keeping stakeholders informed throughout the incident lifecycle.

Here’s how incident fulfillers or managers can use Agentforce to swarm and communicate about the ongoing VPN connectivity issue.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29657e496">Instructions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29657e499">Example Utterance or User Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29657e502">Agent response</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29657e505">Standard Action Engaged</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e496 ">Create a summary of the troubleshooting discussion happening in the Slack
              record channel. This is directly from the Incident record related to the VPN
              outage.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e499 ">
              <ul>
                <li>Summarize the record channel.</li>

                <li>Can you summarize the discussion on the Slack record channel?</li>

                <li>Provide a summary of the record channel conversation.</li>

                <li>Summarize the key points from the record channel.</li>

                <li>Give me a summary of the record channel discussion.</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e502 ">The agent summarizes the linked record channel on Slack to identify the
              problem, key contributors, troubleshooting steps, action items, and
              decisions.</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e505 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_slack_summarize_channel.htm&amp;type=5&amp;language=en_US" target="_blank">Summarize a Slack Channel</a></td>

          </tr>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e496 ">Post the final swarming summary to the problem record to document the
              investigation and resolution plan.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e499 ">
              <ul>
                <li>Post the summary to the feed.</li>

                <li>Share the swarming summary on the record feed.</li>

                <li>Post the final summary to the update feed.</li>

                <li>Share the swarming discussion summary on the feed.</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e502 ">The agent posts the generated swarming summary and incident resolution as a new
              Feed Item on the current record for visibility and historical tracking.</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e505 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_postswarmngsummarytofeeditem.htm&amp;language=en_US" target="_blank">Post To Feed</a></td>

          </tr>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e496 ">Draft an initial notice acknowledging the VPN outage. After a fix is
              identified, provide technical details, including attached files to generate ‌ clear
              resolution communication for employees.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e499 ">
              <ul>
                <li>Draft an email to all employees about the current VPN outage.</li>

                <li>Create an email update for all employees about the VPN outage.</li>

                <li>Compose a notification email to employees about the VPN issue.</li>

                <li>Draft a message to all employees about the current VPN outage.</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e502 ">The agent drafts VPN outage communications. The agent sends a broadcast email
              to acknowledge the issue, followed by a final resolution message detailing the root
              cause, required client updates, a link to a knowledge article, and evidence from
              attachments where relevant.</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d29657e505 ">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_draft_or_revise_email.htm&amp;type=5&amp;language=en_US" target="_blank">Draft or Revise Email</a></p>
            </td>

          </tr>
        </tbody>
      </table>