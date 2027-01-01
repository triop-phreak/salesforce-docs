---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbbdaccbf26271cc1cd97598b4e6ba25eecc9f0855a053234cdaa56279444502
title: Display Quote Line Items for Work Source
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_lightning_web_component_display_quote_line_items_for_work_source.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_lightning_web_component_display_quote_line_items_for_work_source.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 540dea1a7b0a5eba4d69a77d5d09ba2edd2cf04247d4956334726ff40e1a5b4f
description: Provides a comprehensive interface for managing the work sources on a quote, including their associated work types, QLIs, and coverages.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Display Quote Line Items for Work Source

Provides a comprehensive interface for managing the work sources on a quote, including their associated work types, QLIs, and coverages.

## Input Fields

These are the parameters that define what the component shows, which features are active, and how it behaves.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Field Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Description</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enable Loader</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the component should show spinners during fetching of data.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Show Quote Summary</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the quote summary show coverages and work types and allows to delete ‌work source.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Launch Record ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates the ID from which this LWC or the related flow is triggered or launched.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Launch Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates the ConfigureQuote launched from quote when performing async edit operations.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Quote ID (mandatory)</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates the ID for which the work sources and QLIs will be added from the child work order selection.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Pricing Successful</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates the complete status of a pricing call. Any other input is considered a failure.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Disable Coverages</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether to hide the coverage section in the data-table and row action.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Selected Coverages</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates the data that shows which special coverages or warranties are applied to each work source on the quote.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Number of quote Line items to display</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates the number of work sources to be loaded with a single fetch while browsing the list of work sources.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Number of selected quote line items to display</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates the number of records to be loaded with a single fetch while browsing the list for work sources to add for a particular work source type.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Manual Discount Options</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates the value of the discount to show the manual discount application.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Valid Work Order Statuses</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates the work order status such as New, Draft, or In Progress, separated by a comma without any space.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Event Co-Relation ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates the ID to track the events produced and consumed during LMS.</td></tr></tbody></table>

## Output Field

These are the parameter to configure the quote coverage.

 
| OutpuTs | description |
| --- | --- |
| Selected Coverages | Indicates the data that shows which special coverages or warranties are applied to each work source on the quote. |

## Published LMS Events and Triggers

These are the events and their trigger condition to configure the display of QLIs for a work source.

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
            <td class="slds-cell-wrap" style="vertical-align:top;">worksourcedata</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers only when the Show Quote Summary value is true.</p>
              <p>The
                message details value is based on these criteria:</p>
              <ul>
                <li>It is set to true if the quote contains work sources that have QLIs</li>

                <li>It is set to false if there are no work sources, or if the existing work
                  sources have no QLIs.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">showtoast(Operation Type: graphql error, Operation Status: false)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers with these criteria:</p>
              <ul>
                <li>Show Quote Summary - True</li>

                <li>Pricing Completed Value - Not Completed</li>

              </ul>
              <p>This event triggers when there's error in fetching these data from the quote:</p>
              <ul>
                <li>QLIs</li>

                <li>Work source</li>

              </ul>
              <p style="margin-bottom:0;">This event triggers after the coverageselectionchange LMS event and shows the
                selected coverage.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">selectedcoverages</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers under these criteria:</p>
              <ul>
                <li>Message details - Selected coverage value</li>

                <li>Show quote summary - False</li>

              </ul>
              <p>This event triggers after refreshworktypelist LMS event with these criteria:</p>
              <ul>
                <li>Message details - Updated Selected coverage value</li>

                <li>Show quote summary - False</li>

              </ul>
              <p>This event triggers after coverageselectionchange LMS event with these criteria:</p>
              <ul>
                <li>Message details - Updated Selected coverage value</li>

                <li>Show quote summary - False</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">addworksource</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers after you select Add work source and provide these inputs:</p>
              <ul>
                <li>Launch Record ID</li>

                <li>Launch Action Type</li>

                <li>Quote ID</li>

                <li>Number of Selected Quote Line Items</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">deleteworksource</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers when you delete these criteria: </p>
              <ul>
                <li>Message details - Work source ID and name</li>

                <li>Show quote summary - False</li>

              </ul>
              <p>This event triggers when you select Delete Work Source data-table menu option
                with these criteria:</p>
              <ul>
                <li>Message details - Work source ID and name</li>

                <li>Show quote summary - True</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">addworktype</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers when you select Add Work Type data-table menu option with
                all these details:</p>
              <ul>
                <li>Work source ID</li>

                <li>Launch Record ID</li>

                <li>Quote ID</li>

                <li>Valid Work Order Statuses</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">editworktypes</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers when you select Edit Work Type data-table menu option with
                all these details:</p>
              <ul>
                <li>Work source ID</li>

                <li>Launch Record ID</li>

                <li>Quote ID</li>

                <li>Valid Work Order Statuses</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">deleteworktypes</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event triggers when you select Delete Work Types data-table menu option
              including the row’s work source ID.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">selectcoverage</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers when you click the SelectCoverages menu option.</p>
              <p style="margin-bottom:0;">This
                event triggers when you click the View option in the Coverage column for a work
                source.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">vieworktypes</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers when the View Work Types data-table menu option is
                clicked.</p>
              <p style="margin-bottom:0;">This event triggers when the View option of the Work Types column in
                the data-table is clicked.</p>
            </td>

          </tr>
        </tbody>
      </table>

## LMS Events Monitored

These are the events and their triggers monitored for the internal events to handle data refreshes and UI state changes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16671e462">EVENT NAME</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16671e465">Trigger Conditions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="EVENT NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d16671e462 ">refreshworksourcelist</td>

            <td data-label="Trigger Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d16671e465 ">
              <p>This event refreshes ‌all work sources and QLIs under the quote. </p>
              <p>Resets the
                data-table scroll to the top and updates the pagination marker for changes in work
                sources.</p>
              <p style="margin-bottom:0;">Displays the lightning spinner in the data-table while loading
                data.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="EVENT NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d16671e462 ">refreshworktypelist</td>

            <td data-label="Trigger Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d16671e465 ">
              <p>This event refreshes ‌the related QLIs for the work source in the message
                payload. </p>
              <p style="margin-bottom:0;">Shows the lightning spinner in the data-table while loading.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="EVENT NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d16671e462 ">coverageselectionchange</td>

            <td data-label="Trigger Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d16671e465 ">
              <p>This event updates the Selected Coverages using the coverages in the message
                payload for the work source. </p>
              <p>It triggers the showtoast LMS event showing the
                coverages for a selected work source.</p>
              <p>It triggers selectedcoverage LMS event
                with the updated selected coverages.</p>
              <p style="margin-bottom:0;">It updates the data-table coverages
                column to reflect ‌coverages change.</p>
            </td>

          </tr>
        </tbody>
      </table>