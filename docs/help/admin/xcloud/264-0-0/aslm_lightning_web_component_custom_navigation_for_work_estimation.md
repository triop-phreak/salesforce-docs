---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f52243a699530e380d4c11e2455b954f3b3c017f34cd8e5a538d770a00702d63
title: Custom Navigation for Work Estimation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_lightning_web_component_custom_navigation_for_work_estimation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_lightning_web_component_custom_navigation_for_work_estimation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 954d6cff537b63d4b2924a2cc062095b2993fe94048e6aba47bdff9bc0a76377
description: Shows a set of footer options on the screen, where each option is set up to trigger a specific event once you select it.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Custom Navigation for Work Estimation

Shows a set of footer options on the screen, where each option is set up to trigger a specific event once you select it.

## Input Fields

These are the parameters used to configure the component's screen context, control the visibility of its action buttons, and manage its active event listeners.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Field Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Description</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Screen Element API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Indicates the value which shows the action which occurs for any event on each screen
                through the LMS listener:</p>
              <ul>
                <li>EnterQuoteDetails </li>

                <li>ReviewQuoteSummary</li>

                <li>FinishQuoteApproval</li>

                <li>SelectExistingWorkOrder</li>

                <li>AddWorkSourcesWorkTypesCoverages</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Launch Record ID</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Indicates the ID from which this LWC or the related flow is triggered or
              launched.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Quote ID</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Specifies the ID created during work estimation flow.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Show Next Button</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the next option shows up at run time.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Show Skip Button</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Indicate whether the skip option shows up at run time.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Show Done Button</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Indicate whether the done option shows at run time.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Show Cancel Button</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the cancel option shows at run time.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Show Previous Button</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the previous option shows at run time.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Show Save &amp; Close Button</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the save and close option shows at run time.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Show Generate Proposal Button</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the generate proposal option shows at run time.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Generate Proposal Omniscript Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Indicates the name of the OmniScript used to generate the proposal, which must be
              formatted with the type, subtype, and language combination separated by slashes.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Disable Quote Data Listener</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the quotedata event for LMS listener is disabled.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Disable Work Order Data Listener</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the workorderselection event for LMS listener is disabled.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Disable Work Source Data Listener</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> Indicates whether the worksourcedata event for LMS listener is disabled.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Disable Update Quote Status Listener</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the quotestatusupdated event for LMS listener is disabled.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Event Co-Relation ID</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Indicates the ID to track the events produced and consumed during LMS.</td>

          </tr>
        </tbody>
      </table>

## Output Fields

None

## Published LMS Events and Triggers

These are the events and their trigger condition, which primarily occur when you select Next, Cancel, or Generate Proposal.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27219e242">EVENT NAME</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27219e245">Trigger Conditions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="EVENT NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d27219e242 ">navigation</td>

            <td data-label="Trigger Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d27219e245 ">
              <p>This event triggers with these criteria: </p>
              <ul>
                <li>Message action - Next</li>

                <li>Step name - Screen Element API Name Value</li>

                <li> Quote input - ID value</li>

              </ul>
              <p>Optional details also show such as quotedata and selectedworkorders.</p>
              <p> This
                event triggers with these criteria:</p>
              <ul>
                <li>Message action - Cancel</li>

                <li>Launch Record ID - ID value</li>

              </ul>
              <p>This event triggers with these criteria:</p>
              <ul>
                <li>Message action - Previous </li>

              </ul>
              <p>This event triggers with these criteria:</p>
              <ul>
                <li>Message action - Skip</li>

              </ul>
              <p>This event triggers with these criteria:</p>
              <ul>
                <li>Message action - Save and Close</li>

                <li>Launch Record ID - ID value</li>

              </ul>
              <p>This event triggers with these criteria:</p>
              <ul>
                <li>Message action - Done</li>

                <li>Launch Record ID - ID value</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="EVENT NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d27219e242 ">generateproposal</td>

            <td data-label="Trigger Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d27219e245 ">This event triggers when you click Generate Proposal option with Generate Proposal
              Omniscript name and Quote ID details.</td>

          </tr>
        </tbody>
      </table>

## LMS Events Monitored

These are the events and their triggers monitored, which save data from various screens and implement this data for these event listeners.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27219e343">EVENT NAME</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27219e346">ACTION OBSERVED</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="EVENT NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d27219e343 ">quotedata</td>

            <td data-label="ACTION OBSERVED" class="slds-cell-wrap" style="vertical-align:top;" headers="d27219e346 ">
              <p>This event triggers a process that is conditional on the current screen.</p>
              <p style="margin-bottom:0;">If the
                screen is EnterQuoteDetails, the incoming quote data is saved. Enables or disables the Next
                option based on whether the Quote Name and Price Book ID fields have been filled
                out.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="EVENT NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d27219e343 ">workorderselection</td>

            <td data-label="ACTION OBSERVED" class="slds-cell-wrap" style="vertical-align:top;" headers="d27219e346 ">
              <p>Only works if Screen Element API Name is SelectExistingWorkOrder.</p>
              <p>Saves the message
                payload with selected work order and existing work sources data for the navigation
                event.</p>
              <p>Disables the Skip option if the message information has duplicate or
                pre-selected work orders.</p>
              <p style="margin-bottom:0;">Disables the Next option if the message information has
                duplicate work orders or no pre-selected or newly selected work orders.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="EVENT NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d27219e343 ">worksourcedata</td>

            <td data-label="ACTION OBSERVED" class="slds-cell-wrap" style="vertical-align:top;" headers="d27219e346 ">
              <p>Works only if the Screen Element API Name is ReviewQuoteSummary. </p>
              <p style="margin-bottom:0;">Disables the Next
                option if the payload detail is false else enables it if it’s true.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="EVENT NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d27219e343 ">quotestatusupdated</td>

            <td data-label="ACTION OBSERVED" class="slds-cell-wrap" style="vertical-align:top;" headers="d27219e346 ">
              <p>Works only if the Screen Element API Name is FinishQuoteApproval and payload detail is
                Approved or Rejected.</p>
              <p style="margin-bottom:0;">This activates the Done option and disables the Cancel and Previous options.</p>
            </td>

          </tr>
        </tbody>
      </table>