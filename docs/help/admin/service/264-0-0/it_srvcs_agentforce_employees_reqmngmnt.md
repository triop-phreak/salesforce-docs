---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a67abc2cd9cf59f5cfe863e396c1ecc819b7583e03270d25e808d314c72c6fa5
title: AI Actions for Employee Request Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_agentforce_employees_reqmngmnt.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_employees_reqmngmnt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51a98cb100199d663d10289a4f2a93a09c1055d27202813720e85d8d3905c44b
description: Employees can raise issues and track requests using Agentforce actions in a channel of their choice, such as the portal, Slack, or Teams. Improve the overall employee experience and reduce time to resolution.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# AI Actions for Employee Request Management

Employees can raise issues and track requests using Agentforce actions in a channel of their choice, such as the portal, Slack, or Teams. Improve the overall employee experience and reduce time to resolution.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Unlimited and Enterprise editions with AI Agent for Employees add-on.</td></tr></tbody></table>

Agentforce guides employees through the conversation to create a complete and accurate ticket for the IT team, eliminating the need for complex forms.

## Report and Manage Issues

Here’s how an employee reports and manages an unstable Wi-Fi connection and automatically logs an incident by using Agentforce. You can also see the action that's triggered in response to the employee's input.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42043e76">Instructions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42043e79">Example Utterance or User Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42043e82">Agent response</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42043e85">Standard Action Engaged</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e76 ">Describe the issue so that the agent can create an incident ticket on your
              behalf.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e79 ">
              <ul>
                <li>Create an incident for Wi-Fi disconnection on my laptop.</li>

                <li>Report an incident for my laptop's Wi-Fi issue.</li>

                <li>Log an incident for my laptop's Wi-Fi disconnection.</li>

                <li>Open an incident for Wi-Fi issue on my laptop.</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e82 ">The agent clarifies details, creates the incident, and provides a confirmation
              with the ticket number (for example, INC-0001, unstable Wi-Fi, status: assigned to
              IT Network team).</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e85 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_emplyeincdntcretion.htm&amp;language=en_US" target="_blank">Employee Incident Creation</a></td>

          </tr>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e76 ">Provide the incident ID or a description of the issue so that the agent can
              generate a summary of the current status and latest updates.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e79 ">
              <ul>
                <li>Can you give me a summary of my Wi-Fi issue?</li>

                <li>Can you summarize my Wi-Fi connectivity issue?</li>

                <li>Summarize the details of my Wi-Fi issue.</li>

                <li>Can you give me an overview of my Wi-Fi problem?</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e82 ">The agent generates a summarized update with the issue, status, assignee, and
              latest developments (for example, the agent identifies the issue as unstable Wi-Fi,
              status: in progress, assigned to: David Park (Network Operations Team).</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e85 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_summincforemplyes.htm&amp;language=en_US" target="_blank">Summarize Incident for Employees</a></td>

          </tr>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e76 ">Provide the incident ID or keywords so that the agent can locate the relevant
              record and prompt you to choose a next action.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e79 ">
              <ul>
                <li>Find my incident INC-0001.</li>

                <li>Can you find incident INC-0001?</li>

                <li>Can you pull up incident INC-0001?</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e82 ">The agent locates and confirms incident (for example, INC-0001, unstable Wi-Fi,
              status: in progress). It then prompts the user to choose an action. Employees can
              choose actions such as request a summary, add a comment, or check the latest
              update.</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e85 "><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&amp;type=5&amp;language=en_US" target="_blank">Identify Record by Name</a></td>

          </tr>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e76 ">Provide the incident ID, subject, or a description of the issue so that the
              agent can locate the record and add your comment or update.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e79 ">
              <ul>
                <li>Add a comment to INC-0001.</li>

                <li>Update my Wi-Fi ticket.</li>

                <li>I want to add an update to my laptop issue.</li>

                <li>Add a note ‌to my Wi-Fi connectivity problem.</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e82 ">
              <p>The agent finds the ticket by ID, subject, or description. It then confirms the
                record before adding the update (for example: The connection drops every five
                minutes in the conference room).</p>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> It can take up to 15 minutes for the Identify Record by Name service to
                      index a new record. If you use the Create Incident action, you might not be able
                      to find, summarize, or add a comment to that record immediately.</div>
                  </div>
                </div>
              </div>
            </td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e85 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_addcommentrecord.htm&amp;type=5&amp;language=en_US" target="_blank">Add Comment to Record</a></td>

          </tr>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e76 ">Provide the incident ID or a description of the issue so that the agent can
              check the status and reopen the ticket if eligible.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e79 ">
              <ul>
                <li>Can you reopen my laptop ticket?</li>

                <li>My Wi-Fi issue is back reopen the ticket.</li>

                <li>Please reopen incident INC-0001.</li>

                <li>Reopen my ticket about the Wi-Fi connection.</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e82 ">The agent identifies the relevant incident and checks its status. If the
              incident is Resolved, the agent changes the status to Open and notifies the support
              team. If the incident is Closed, the agent explains that it can't be reopened and
              offers to help create another ticket. For incidents in progress, the agent confirms
              the team is working on the issue and will provide updates.</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e85 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_reopenticket.htm&amp;type=5&amp;language=en_US" target="_blank">Reopen a Ticket</a></td>

          </tr>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e76 ">Describe the issue so that the agent can search for matching open records and
              provide the latest status and updates.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e79 ">
              <ul>
                <li>What's the update on my Wi-Fi issue?</li>

                <li>What is the status of my connectivity issue?</li>

                <li>How is the Wi-Fi ticket coming along?</li>

                <li>Check the status of my internet issue.</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e82 ">The agent parses the query, such as Wi-Fi and searches for open records. If a
              match is found (INC-0001), it provides the latest progress, priority, and assignee.
              Depending on the results, the agent can also ask for clarification on multiple
              matches or offer to create a ticket. (for example, Your Wi-Fi issue is currently in
              progress and assigned to David Park. It was last updated 20 minutes ago).</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e85 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getincidentsbasedondescription.htm&amp;type=5&amp;language=en_US" target="_blank">Get Incidents Based on Description</a></td>

          </tr>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e76 ">Describe the issue with your hardware asset so that the agent can look up your
              assigned assets in the IT Asset Management (ITAM) system and associate the correct
              asset with the incident.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e79 ">
              <ul>
                <li>My laptop is not working.</li>

                <li>I'm having an issue with my monitor.</li>

                <li>My MacBook is not turning on.</li>

                <li>There's a problem with my phone.</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e82 ">
              <p>The agent performs a real-time lookup in the ITAM system or CMDB for assets of
                the reported type assigned to the employee. The response varies based on the result.</p>
              <ul>
                <li><strong>Single asset:</strong> The agent confirms the assigned asset with the employee
                  (for example, I see you're assigned a Dell XPS 15 (Asset Tag: ASSET123). Is this
                  the device you're having an issue with?). Upon confirmation, the asset is
                  automatically associated with the incident.</li>

                <li><strong>Multiple assets:</strong> The agent presents a list and asks the employee to
                  specify the asset (for example, Which monitor are you referring to? 1. Dell 24"
                  (Tag: ASSET456) or 2. HP 22" (Tag: ASSET789)?).</li>

              </ul>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> If no asset of the reported type is found in the employee's name, the agent
                      informs the employee and proceeds with creating the incident without a linked
                      Configuration Item (CI).</div>
                  </div>
                </div>
              </div>
            </td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e85 ">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_retrieveassignedassets.htm&amp;type=5&amp;language=en_US" target="_blank">Retrieve Assigned Assets</a></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e76 ">Ask about a company policy so that the agent can use your role and location to
              find the relevant policy, confirm your eligibility, and provide the policy
              link.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e79 ">
              <ul>
                <li>How much can I expense for my home Wi-Fi?</li>

                <li>Am I eligible for the education reimbursement program?</li>

                <li>What is the spending limit for a client dinner?</li>

                <li>How many days of sick leave do I get?</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e82 ">The agent uses the role and location of the employee to find relevant policies.
              It confirms eligibility and provides the policy link (for example, You're eligible
              for a monthly Wi-Fi reimbursement of up to ₹1,500).</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e85 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_answerpolicyquestion.htm&amp;type=5&amp;language=en_US" target="_blank">Answer Policy Question</a></td>

          </tr>
        </tbody>
      </table>

## Order Equipment and Services

Here’s how an employee finds service items, provides required details, and submits hardware or software requests by using Agentforce.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42043e400">Instructions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42043e403">Example Utterance or User Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42043e406">Agent response</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42043e409">Standard Action Engaged</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e400 ">Find the correct catalog item using a description.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e403 ">
              <ul>
                <li>I need a new Wi-Fi router for my home office.</li>

                <li>How do I request a replacement laptop?</li>

                <li>I'd like to order a network adapter.</li>

                <li>Can I get a newer MacBook?</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e406 ">The agent searches the service catalog using your description. It finds the
              matching item (for example, Standard wireless router) and asks if you want to create
              a request.</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e409 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_identifyservicecatalogitem.htm&amp;type=5&amp;language=en_US" target="_blank">Identify Service Catalog Item</a></td>

          </tr>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e400 ">Select each configuration option when prompted. The agent filters subsequent
              choices based on your selection.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e403 ">
              <ul>
                <li>Help me configure a hardware request.</li>

                <li>I need to renew my software license.</li>

                <li>I would like to order a new desktop computer.</li>

                <li>Can I get a newer MacBook?</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e406 ">
              <p>The agent consults a pre-defined configuration table and guides you through a
                series of dependent choices. Each selection filters the available options for the
                next step (for example, after you select Mac, the agent presents only Mac-compatible
                models such as M2 Air or M2 Pro). The agent only presents valid, pre-approved configurations.</p>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This approach is designed for catalog items with a manageable, predictable
                      set of configuration options. It isn't intended for highly complex level product
                      configurations.</div>
                  </div>
                </div>
              </div>
            </td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d42043e409 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_executeservicecatalogitemflow.htm&amp;type=5&amp;language=en_US" target="_blank">Execute Service Catalog Item Flow</a></td>

          </tr>
        </tbody>
      </table>