---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 053f72b81c2820a34e536ccbc9b9f80c64c83be60fab7fa5b4d99dce64f7c8bf
title: AI Actions for Hardware Request Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_agentforce_employees_hardware_req_mngmnt.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_employees_hardware_req_mngmnt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 713a67daf99e4676d7873569f11d1bdd2622c9e1840185288ab4ffc20dc02ace
description: Employees can order corporate hardware, request peripherals and upgrades, and report equipment issues using Agentforce in a channel of their choice, such as the portal, Slack, or Teams. Ensure policy compliance and accelerate equipment provisioning and hardware issue resolution.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# AI Actions for Hardware Request Management

Employees can order corporate hardware, request peripherals and upgrades, and report equipment issues using Agentforce in a channel of their choice, such as the portal, Slack, or Teams. Ensure policy compliance and accelerate equipment provisioning and hardware issue resolution.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Unlimited and Enterprise editions with AI Agent for Employees add-on.</td></tr></tbody></table>

Agentforce guides employees through selecting approved devices, verifying specifications and policy requirements, and routing hardware defects for technical resolution.

## Get Current Assigned Asset Details

Here's how an employee reports a hardware issue and the agent automatically identifies the assigned asset by using Agentforce. You can also see the action that's triggered in response to the employee's input.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134212e73">Instructions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134212e76">Example Utterance or User Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134212e79">Agent response</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134212e82">Standard Action Engaged</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d134212e73 ">Describe the issue with your hardware asset so that the agent can look up your
              assigned assets in the IT Asset Management (ITAM) system and associate the correct
              asset with the incident.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d134212e76 ">
              <ul>
                <li>My laptop is not working.</li>

                <li>I'm having an issue with my monitor.</li>

                <li>My MacBook is not turning on.</li>

                <li>There's a problem with my phone.</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d134212e79 ">
              <p>The agent performs a real-time search in the ITAM system or CMDB for assets of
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

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d134212e82 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_retrieveassignedassets.htm&amp;type=5&amp;language=en_US" target="_blank">Retrieve Assigned Assets</a></td>

          </tr>
        </tbody>
      </table>

## Answer Questions with Knowledge

Here's how an employee asks a question about hardware policies and equipment procurement by using Agentforce. You can also see the action that's triggered in response to the employee's input.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134212e167">Instructions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134212e170">Example Utterance or User Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134212e173">Agent response</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134212e176">Standard Action Engaged</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d134212e167 ">Ask a question about hardware procurement policies, approved device
              specifications, or equipment troubleshooting so that the agent can search the
              knowledge base and provide a relevant answer.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d134212e170 ">
              <ul>
                <li>What is the policy for requesting a corporate laptop?</li>

                <li>Which peripherals are approved for remote work setups?</li>

                <li>How do I report a defective monitor?</li>

                <li>What is the hardware upgrade eligibility policy?</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d134212e173 ">The agent searches the knowledge base and returns a relevant answer based on
              your question (for example, employees are eligible to request a hardware upgrade
              after three years of use; submit a request through the IT service portal with your
              current asset tag and preferred replacement model). If no match is found, the agent
              offers to raise a ticket or escalate to the support team.</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d134212e176 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_answrplcyquestion.htm&amp;type=5&amp;language=en_US" target="_blank">Answer Questions with Knowledge</a></td>

          </tr>
        </tbody>
      </table>

## Get Eligible Service Catalog Items

Here's how an employee retrieves eligible hardware service catalog items by using Agentforce. You can also see the action that's triggered in response to the employee's input.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134212e244">Instructions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134212e247">Example Utterance or User Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134212e250">Agent response</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134212e253">Standard Action Engaged</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d134212e244 ">Describe the hardware equipment or peripheral you need so that the agent can
              retrieve the eligible service catalog items that match your request.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d134212e247 ">
              <ul>
                <li>What hardware catalog items am I eligible for?</li>

                <li>Show me the available devices I can request from IT.</li>

                <li>What laptop or peripheral options can I order from the catalog?</li>

                <li>List the hardware services available for my role.</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d134212e250 ">The agent retrieves a list of eligible service catalog items based on your
              description and presents the matching results (for example, based on your request,
              the following service catalog items are available: Laptop Request, External Monitor,
              Docking Station, and Keyboard and Mouse Bundle). Select an item to proceed with your
              request.</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d134212e253 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getelgblesrvcecatalogitems.htm&amp;type=5&amp;language=en_US" target="_blank">Get Eligible Service Catalog Items</a></td>

          </tr>
        </tbody>
      </table>

## Execute Service Catalog Item Flow

Here's how an employee runs a hardware service catalog item flow by using Agentforce. You can also see the action that's triggered in response to the employee's input.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134212e322">Instructions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134212e325">Example Utterance or User Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134212e328">Agent response</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134212e331">Standard Action Engaged</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d134212e322 ">Request a hardware service catalog item so that the agent can initialize the
              flow using the product ID and guide you through each configuration step until the
              request is complete.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d134212e325 ">
              <ul>
                <li>I need to order a new laptop for my work.</li>

                <li>How do I request an external monitor for my home office?</li>

                <li>I'd like to order a docking station for my desk.</li>

                <li>Can I request a keyboard and mouse for my workstation?</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d134212e328 ">
              <p>The agent initializes the service catalog item flow using the product ID and
                guides you through a series of steps, collecting the required inputs at each stage
                (for example, after you select Laptop Request, the agent prompts you to specify the
                preferred model, operating system, required specifications, and delivery address).
                The agent continues looping through subsequent steps until the flow is complete or
                an error is returned.</p>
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

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d134212e331 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_executeservicecatalogitemflow.htm&amp;type=5&amp;language=en_US" target="_blank">Execute Service Catalog Item Flow</a></td>

          </tr>
        </tbody>
      </table>

## Get Product Launch Card

Here's how an employee retrieves hardware service process launch details by using Agentforce. You can also see the action that's triggered in response to the employee's input.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134212e404">Instructions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134212e407">Example Utterance or User Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134212e410">Agent response</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134212e413">Standard Action Engaged</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d134212e404 ">Provide the hardware product or equipment request name so that the agent can
              retrieve the corresponding process launch details, including the cover image and the
              intake form link.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d134212e407 ">
              <ul>
                <li>How do I get started with the laptop request process?</li>

                <li>Show me the launch details for the peripheral equipment request service.</li>

                <li>Where can I find the intake form for the hardware upgrade request?</li>

                <li>Get me the product launch card for the docking station request service.</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d134212e410 ">The agent retrieves the process launch details for the requested hardware
              service and presents a card with the cover image and a link to the specific intake
              form (for example, here is the launch card for the Laptop Request process. Click the
              link to open the intake form and submit your request).</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d134212e413 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getproductlaunchcard.htm&amp;type=5&amp;language=en_US" target="_blank">Get Product Launch Card</a></td>

          </tr>
        </tbody>
      </table>

## Create Incident For Employee

Here's how an employee creates an incident for an unresolved hardware issue by using Agentforce. You can also see the action that's triggered in response to the employee's input.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134212e481">Instructions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134212e484">Example Utterance or User Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134212e487">Agent response</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134212e490">Standard Action Engaged</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d134212e481 ">Describe your hardware issue so that the agent can create an incident on your
              behalf if the issue cannot be resolved with knowledge articles or if no relevant
              articles exist.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d134212e484 ">
              <ul>
                <li>My laptop still won't turn on after following the steps. Please raise a
                  ticket.</li>

                <li>None of the articles helped with my monitor issue. Can you create an incident
                  for me?</li>

                <li>I need to log an incident for my defective keyboard.</li>

                <li>The suggested articles didn't fix my docking station issue. Please create an
                  incident.</li>

              </ul>
            </td>

            <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d134212e487 ">
              <p>The agent creates an incident for the reported hardware issue and provides a
                confirmation with the ticket number (for example, INC-0007, laptop not powering on,
                Dell XPS 15, Asset Tag: ASSET123, status: assigned to Hardware Support team).</p>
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

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d134212e490 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_createincidentforemployee.htm&amp;type=5&amp;language=en_US" target="_blank">Create Incident For Employee</a></td>

          </tr>
        </tbody>
      </table>