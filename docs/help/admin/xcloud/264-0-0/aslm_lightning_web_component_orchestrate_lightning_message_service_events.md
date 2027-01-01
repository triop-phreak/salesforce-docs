---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdaab462f82615616c5e21e96da9982a9fa729c41faf9b5f59d72c0fe6a69fa6
title: Orchestrate Lightning Message Service Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_lightning_web_component_orchestrate_lightning_message_service_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_lightning_web_component_orchestrate_lightning_message_service_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ea40c8e983b937cad5363b6d28061275659d0c45f03ebef4e574da9b5e6ff1b
description: Use this LWC to orchestrate UI events like modal openings, hyperlink redirections, and messages triggered by clicking other components. This manages the global lightning spinner by having it listen to the loaderstatus event to show an operation in progress.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Orchestrate Lightning Message Service Events

Use this LWC to orchestrate UI events like modal openings, hyperlink redirections, and messages triggered by clicking other components. This manages the global lightning spinner by having it listen to the loaderstatus event to show an operation in progress.

## Input Fields

These parameters ‌detail whether the specific LMS listeners for various events are enabled or disabled to customize the LWC component's functionality and event handling.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Field Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Description</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Open URL in New tab</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the URLs open in a new browser tab.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Disable URL Navigation Listener</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the LMS listener for the urlnavigation event is disabled.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Disable Toast Listener</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the LMS listener for the showtoast event is disabled.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Disable Loader Listener</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the LMS listener for the loaderstatus event is disabled.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Disable Navigation Listener</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the LMS listener for the navigation event is disabled.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Disable Work Source Modal Listener</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the LMS listener for the addworksource event is disabled.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Disable Cancel Work Order Listener Modal</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the LMS listener for the workordercancel event is disabled.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Disable Delete Work Type Modal Listener</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the LMS listener for the deleteworktypes events is disabled.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Disable Delete Work Source Modal Listener</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the LMS listener for the deleteworksource event is disabled.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Disable Add Work Type Modal Listener</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the LMS listener for the addworktype event is disabled.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Disable Select Coverage Modal Listener</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the LMS listener for the selectcoverage event is disabled.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Disable Book Service Appointment Listener</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the LMS listener for the bookserviceappointment event is disabled.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Disable Edit Work Type Modal Listener</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the LMS listener for the editworktypes event is disabled.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Disable View Work Type Modal Listener</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the LMS listener for the viewworktypes event is disabled.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Disable Generate Proposal Listener</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the LMS listener for the generateproposal event is disabled.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Event Co-Relation ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Specifies the ID to track the events that were produced and consumed during LMS.</td></tr></tbody></table>

## Output Fields

None

## Published LMS Events and Triggers

These are the events and their corresponding trigger condition, detailing when each event is initiated based on specific actions and criteria within the LWC.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Event Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Trigger Condition</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">showtoast</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers after the generateproposal event:</p>
              <ul>
                <li>If the OS name in the message isn't valid</li>

                <li>If you do not have DocGenRuntimeUser permission</li>

                <li>After the bookserviceappointment event if you do not have
                  BookServiceAppointment permission</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">updatequote</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers after the navigation event with these criteria:</p>
              <ul>
                <li>Message action - Next</li>

                <li>Step name - EnterQuoteDetails</li>

                <li>Quote input - ID value</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">createquote</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers after the navigation event with these criteria:</p>
              <ul>
                <li>Message action - Next</li>

                <li>Step name - EnterQuoteDetails</li>

                <li>Quote input - No ID value</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">initiatepricing</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers after the navigation event with these criteria:</p>
              <ul>
                <li>Message action - Next</li>

                <li>Step name - AddWorkSourcesWorkTypesCoverages</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">createworksourcesfromworkorders</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers after the navigation event with these criteria:</p>
              <ul>
                <li>Message action - Next</li>

                <li> Step name - SelectExistingWorkOrder</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## LMS Events Monitored

These are the events and their corresponding triggers monitored for a variety of LMS events, including opening modals, managing UI elements, and handling navigation.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Event Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Trigger Monitored</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">addworksource</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event opens a window with Add Work Source for Work Estimation LWC with the
              data provided in the message.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">deleteworksource</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event opens a window with the Delete Records LWC using the specified
              record IDs, names, and the worksource object name to initiate deletion.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">deleteworktypes</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> This event opens a window containing the Delete Records for Work Estimation
              LWC using the Record IDs, names, and the worktype as object name.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">selectcoverage</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event opens a window with the Show Coverages LWC along with the header and
              footer with the data provided in the message.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">showtoast</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event opens a pop-up notification showing a success or an error message
              which depends on the operation data it receives.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">loaderstatus</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event controls the visibility of the lightning spinner with the data
              provided in the message.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">navigation</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers when there is an action input or message detail with these criteria:</p>
              <ul>
                <li>Message action - Previous</li>

                <li> Event fired - FlowNavigationBackEvent</li>

              </ul>
              <ul>
                <li>Message action - Skip</li>

                <li>Event fired - FlowNavigationNextEvent</li>

              </ul>
              <ul>
                <li>Message action - Cancel or Done or Save and Close</li>

                <li>Event fired - Exit</li>

              </ul>
              <ul>
                <li>Message action - Next</li>

                <li>Step name - Enterquotedetails</li>

                <li>Event fired - updatequote or createquote</li>

              </ul>
              <ul>
                <li>Message action - Next</li>

                <li>Step name - AddWorkSourcesWorkTypesCoverages</li>

                <li>Event fired - initiatepricing</li>

              </ul>
              <ul>
                <li>Message action - Next</li>

                <li>Step name - SelectExistingWorkOrder</li>

                <li>Event fired - createworksourcesfromworkorders</li>

              </ul>
              <ul>
                <li>Message action - Next</li>

                <li>Step name - Any other step</li>

                <li>Event fired - FlowNavigationNextEvent</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">urlnavigation</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event opens a record page in the current browser only when the conditions
              to open a new tab has failed.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">workordercancel</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event opens the Delete Records for Work Estimation LWC window using the
              Record ID and Updation Name and the object name as workorder.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">editworktypes</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event opens the Work Type Actions for Work Estimation LWC window using the
              data provided and the action as editWorkType.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">addworktypes</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event opens the Work Type Actions for Work Estimation LWC window using
              the data provided and the action as addWorkType.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">viewworktypes</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event opens the Show Work Type Details LWC window using the data provided
              in the message.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">generateproposal</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers only with these criteria:</p>
              <ul>
                <li>With correct user permissions</li>

                <li>Omniscript name is correctly formatted</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">bookserviceappointments</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">The system will only open the appointment booking screen if you have the
              correct permission else it will show an error message.</td>

          </tr>
        </tbody>
      </table>