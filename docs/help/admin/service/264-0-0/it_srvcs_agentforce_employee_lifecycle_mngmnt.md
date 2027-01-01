---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b950bc1fbcf64eb5f9e322b98e7fe6f325fbd5b201bf90bab23e745af6ddaac1
title: AI Actions for Employee Lifecycle Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_agentforce_employee_lifecycle_mngmnt.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_employee_lifecycle_mngmnt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5efc675f0e71039306ee208c9dd575df5c07660796df8c66ebd6555e05f0c50
description: Employees can request onboarding, offboarding, promotions, transfers, resignations, role changes, and manager changes using Agentforce in a channel of their choice, such as the portal, Slack, or Teams. Streamline employee transitions and reduce time to resolution for lifecycle events.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# AI Actions for Employee Lifecycle Management

Employees can request onboarding, offboarding, promotions, transfers, resignations, role changes, and manager changes using Agentforce in a channel of their choice, such as the portal, Slack, or Teams. Streamline employee transitions and reduce time to resolution for lifecycle events.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Unlimited and Enterprise editions with AI Agent for Employees add-on.</td></tr></tbody></table>

Agentforce guides employees through submitting lifecycle requests, tracking transition status, and completing required documentation through intuitive workflows and automated processing.

## Answer Questions with Knowledge

Here's how an employee asks a question about lifecycle processes and transition policies by using Agentforce. You can also see the action that's triggered in response to the employee's input.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10543e73">Instructions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10543e76">Example Utterance or User Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10543e79">Agent response</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10543e82">Standard Action Engaged</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d10543e73 ">Ask a question about employee lifecycle policies, onboarding or offboarding
              procedures, or role change requirements so that the agent can search the knowledge
              base and provide a relevant answer.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d10543e76 ">
              <ul>
                <li>What is the process for onboarding a new team member?</li>

                <li>How do I initiate an internal transfer request?</li>

                <li>What documentation is required for an employee resignation?</li>

                <li>What steps are involved in a role change or promotion?</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d10543e79 ">The agent searches the knowledge base and returns a relevant answer based on
              your question (for example, to initiate an internal transfer, submit a transfer
              request form with the employee's current role, target role, effective date, and
              approving manager). If no match is found, the agent offers to raise a ticket or
              escalate to the support team.</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d10543e82 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_answrplcyquestion.htm&amp;type=5&amp;language=en_US" target="_blank">Answer Questions with Knowledge</a></td>

          </tr>
        </tbody>
      </table>

## Get Eligible Service Catalog Items

Here's how an employee retrieves eligible lifecycle service catalog items by using Agentforce. You can also see the action that's triggered in response to the employee's input.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10543e150">Instructions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10543e153">Example Utterance or User Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10543e156">Agent response</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10543e159">Standard Action Engaged</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d10543e150 ">Describe the lifecycle event or employee transition you need to initiate so
              that the agent can retrieve the eligible service catalog items that match your
              request.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d10543e153 ">
              <ul>
                <li>What employee lifecycle catalog items am I eligible for?</li>

                <li>Show me the available services for onboarding a new employee.</li>

                <li>What offboarding or transition services can I request from the catalog?</li>

                <li>List the lifecycle request options available for my team.</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d10543e156 ">The agent retrieves a list of eligible service catalog items based on your
              description and presents the matching results (for example, based on your request,
              the following service catalog items are available: New Employee Onboarding, Internal
              Transfer Request, Promotion Processing, and Offboarding Checklist). Select an item
              to proceed with your request.</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d10543e159 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getelgblesrvcecatalogitems.htm&amp;type=5&amp;language=en_US" target="_blank">Get Eligible Service Catalog Items</a></td>

          </tr>
        </tbody>
      </table>

## Execute Service Catalog Item Flow

Here's how an employee runs an employee lifecycle service catalog item flow by using Agentforce. You can also see the action that's triggered in response to the employee's input.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10543e227">Instructions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10543e230">Example Utterance or User Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10543e233">Agent response</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10543e236">Standard Action Engaged</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d10543e227 ">Request a lifecycle service catalog item so that the agent can initialize the
              flow using the product ID and guide you through each step until the request is
              complete.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d10543e230 ">
              <ul>
                <li>I need to initiate an onboarding request for a new hire.</li>

                <li>How do I submit an internal transfer for my team member?</li>

                <li>I'd like to process a promotion request for an employee.</li>

                <li>Can I start the offboarding process for a departing employee?</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d10543e233 ">
              <p>The agent initializes the service catalog item flow using the product ID and
                guides you through a series of steps, collecting the required inputs at each stage
                (for example, after you select New Employee Onboarding, the agent prompts you to
                provide the hire date, role, department, and manager details). The agent continues
                looping through subsequent steps until the flow is complete or an error is
                returned.</p>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This action is designed for catalog items with a manageable, predictable set
                      of configuration options. It is not intended for highly complex product
                      configurations.</div>
                  </div>
                </div>
              </div>
            </td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d10543e236 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_executeservicecatalogitemflow.htm&amp;type=5&amp;language=en_US" target="_blank">Execute Service Catalog Item Flow</a></td>

          </tr>
        </tbody>
      </table>

## Get Product Launch Card

Here's how an employee retrieves lifecycle service process launch details by using Agentforce. You can also see the action that's triggered in response to the employee's input.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10543e310">Instructions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10543e313">Example Utterance or User Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10543e316">Agent response</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10543e319">Standard Action Engaged</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d10543e310 ">Provide the lifecycle service or employee transition process name so that the
              agent can retrieve the corresponding process launch details, including the cover
              image and the intake form link.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d10543e313 ">
              <ul>
                <li>How do I get started with the employee onboarding request process?</li>

                <li>Show me the launch details for the internal transfer service.</li>

                <li>Where can I find the intake form for the promotion request?</li>

                <li>Get me the product launch card for the offboarding checklist service.</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d10543e316 ">The agent retrieves the process launch details for the requested lifecycle
              service and presents a card with the cover image and a link to the specific intake
              form (for example, here is the launch card for the New Employee Onboarding process.
              Click the link to open the intake form and submit your request).</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d10543e319 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getproductlaunchcard.htm&amp;type=5&amp;language=en_US" target="_blank">Get Product Launch Card</a></td>

          </tr>
        </tbody>
      </table>

## Create Incident For Employee

Here's how an employee creates an incident for an unresolved lifecycle event issue by using Agentforce. You can also see the action that's triggered in response to the employee's input.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10543e387">Instructions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10543e390">Example Utterance or User Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10543e393">Agent response</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10543e396">Standard Action Engaged</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d10543e387 ">Describe your employee lifecycle issue so that the agent can create an incident
              on your behalf if the issue cannot be resolved with knowledge articles or if no
              relevant articles exist.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d10543e390 ">
              <ul>
                <li>The onboarding process for my new hire is stuck. Please raise a ticket.</li>

                <li>None of the articles helped with my transfer request issue. Can you create an
                  incident for me?</li>

                <li>I need to log an incident for a failed offboarding process.</li>

                <li>The suggested articles didn't resolve my promotion request issue. Please
                  create an incident.</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d10543e393 ">
              <p>The agent creates an incident for the reported lifecycle issue and provides a
                confirmation with the ticket number (for example, INC-0018, new employee onboarding
                blocked due to missing system access for John Smith, status: assigned to HR
                Operations team).</p>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The agent creates an incident only when the issue cannot be resolved with
                      existing knowledge articles or when no relevant articles are available. If
                      matching knowledge articles are found, the agent presents them first before
                      creating an incident.</div>
                  </div>
                </div>
              </div>
            </td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d10543e396 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_createincidentforemployee.htm&amp;type=5&amp;language=en_US" target="_blank">Create Incident For Employee</a></td>

          </tr>
        </tbody>
      </table>