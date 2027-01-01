---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee2fa57d08532f1f59ca415836e8994548398d170d81fd3a817b0fcacdad3b2a
title: In-Progress Work Component Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_cc_in_progress_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_cc_in_progress_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 394c13ac1cf73ba8e8e7a66573014030b0172c24e1b597f92093190391f80f3f
description: Fields for the In-Progress Work Lightning App Builder component. All columns are available in both Service View and Sales View. Selecting a view provides a pre-configured starting layout for quicker setup.
products:
  - Service Cloud
release: "264"
---
# In-Progress Work Component Fields

Fields for the In-Progress Work Lightning App Builder component. All columns are available in both Service View and Sales View. Selecting a view provides a pre-configured starting layout for quicker setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## In-Progress Work Component Fields

The In-Progress Work component provides a live, consolidated list view of all work items currently owned by active service representatives and AI agents in Command Center for Service V2. Administrators can select between Service View and Sales View, and customize which columns are visible.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d186089e63">Column</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d186089e66">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">Channels</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">Salesforce object type for work, such as Lead, Case, and SOS.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">Details</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">Information from the object's primary compact layout to provide more context about the work item.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">Assigned To</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">The name of the service representative or AI agent assigned to the work.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">Route By</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">The routing mechanism used to assign the work item like Queue, Skill or Direct to Agent.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">Work Size</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">The size of the Omni-Channel work item based on the associated routing
              configuration.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">INTR</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">A Boolean showing whether the work is interruptible or not. A checkmark indicates interruptible work.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">Requested Time</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">The date and time on which the item was assigned to the queue, skills, service rep, or agent.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">Handle Time</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">The amount of time the item has been open with the service representative. It's calculated using the difference between the current time and when the service representative accepted the work.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">Assigned Time</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">Date and time on when Omni-Channel pushed and assigned the item into the service representative's Omni-Channel component.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">Speed To Answer</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">How quickly the service representative opened the assigned item. It's calculated as the amount of time between when the work was requested and when the service representative accepted it.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">Accepted Time</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">Date and time when the service representative accepted the work item.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">Flag</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">Visual indicator for flagged work items. Click to view internal whisper messages and lower active flags.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">Action</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">Actions available for the work item.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">Lead Name</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">The name of the lead associated with the work item.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">Contact Name</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">The name of the contact associated with the work item.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">Company</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">The company name associated with the lead.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">Account</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">The account associated with the work item.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">Lead Owner</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">The owner of the lead record.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">Contact Owner</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">The owner of the contact record.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">First Engagement</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">Timestamp when the first engagement with the lead or contact occurred.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">Turns</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">The total number of messages exchanged in the conversation.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">Lead Source</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">The source from which the lead originated.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">Contact Source</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">The source from which the contact originated.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">Lead Title</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">The job title of the lead.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">Contact Title</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">The job title of the contact.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">Rating</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">The rating assigned to the lead.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">Lead Campaign</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">The campaign associated with the lead.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">Contact Campaign</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">The campaign associated with the contact.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">Lead Status</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">The current status of the lead.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e63 "><samp class="parmname">User Sentiment</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186089e66 ">
              <p>The current customer sentiment for the work item, like Positive, Neutral, or
                Negative. Sentiment data requires at least 5 messages in the conversation before
                it populates. </p>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Customers need Customer Signals Intelligence (CSI) Add-On or Service Rep
                      Assistant (SRA) to see Sentiment as a column option.</div>
                  </div>
                </div>
              </div>
            </td>

          </tr>
        </tbody>
      </table>