---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1026a82e78ab49fd0a1aa02568d1d4c8d1fa113dae2dcb580a3701fbf0accac1
title: Create a Guided Experience Screen Flow and Add Cards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_gx_create_screen_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_gx_create_screen_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01d45c014b30710765d079a2cdfa65d37bbec015282a1828968741a820022661
description: A Guided Experience screen flow for Workforce Scheduling defines the single screen of cards that a mobile worker sees for one step of a visit's guided experience. Create the screen flow, and then add cards to its screen. A screen flow has one Screen element, and the Screen element holds only Guided Experience cards.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Create a Guided Experience Screen Flow and Add Cards

A Guided Experience screen flow for Workforce Scheduling defines the single screen of cards that a mobile worker sees for one step of a visit's guided experience. Create the screen flow, and then add cards to its screen. A screen flow has one Screen element, and the Screen element holds only Guided Experience cards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: Workforce Scheduling</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Data Capture forms require Data Capture setup. See <a href="https://help.salesforce.com/s/articleView?id=service.wfs_data_capture_about.htm&amp;release=264.0.0&amp;type=5" title="Data Capture creates dynamic forms that work online or offline in the Field Service mobile app. Build forms from reusable assessment questions that follow conditional logic, tailoring questions based on how a mobile worker answers earlier questions. With auto-save, mobile workers can navigate away from a form, and even close the app, without losing their work.">Capture Data by Using Forms</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22337e81">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22337e81 ">To create, edit, and activate flows:</td>
              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22337e81 ">Manage Flow</td>
            </tr>
          </tbody>
        </table>

Before you begin, create and activate the data retrieval flow that returns each card's record and any flow that a card opens. See [Create a Data Retrieval Flow for a Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_create_data_retrieval_flow.htm&release=264.0.0&type=5 "Create a data retrieval flow for Guided Experience in Workforce Scheduling to fetch the records that a card shows to the mobile worker, such as the visit and the visit's account. The flow is read-only and runs each time the screen is shown or refreshed.").

Each card has a Fields tab for its properties and an Event tab for its data retrieval flow. For a card that opens a flow, the Event tab also contains the flow to launch.

In this example, you create one screen flow, Fire Inspection Review Screen, for a fire safety inspection of a licensed business. It has multiple cards: a Record Details card that shows the business and a Related List of Attachments card that shows prior inspection reports attached to the business. It also has a Data Capture Form card that opens the fire inspection checklist.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. In the New Automation window, search for GX, and then select **Guided Experience Screen Flow**. If Guided Experience flow types don't appear, see [Troubleshoot Guided Experience for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_gx_troubleshoot.htm&release=264.0.0&type=5 "Fix common Guided Experience problems on Workforce Scheduling visits, such as a visit that opens its Details and Related tabs instead of Job Home, or a card that is empty. Each entry names who can check and fix the problem. Admins check setup, and you can pass the mobile worker steps on to the mobile worker.").
4. Add a Screen element to the flow. For Label, enter Fire Inspection, and then click **Done**. The Screen element's label doesn't appear in the mobile app.
5. Save the flow. For Flow Label, enter Fire Inspection Review Screen.
6. Add each card to the screen. Add the cards in the order that the mobile worker uses them. Repeat these steps for each card. For the values to enter for the fire inspection example, see the examples at the end of this topic.
    1. In Flow Builder, open the screen flow, such as Fire Inspection Review Screen, and then open its Screen element.
    2. From the Components pane, drag the card onto the screen, below any cards that you have added.
    3. For API Name, enter the card's API name. Mobile workers don't see the API name.
    4. On the **Event** tab, for Data Retrieval Flow, select the card's data retrieval flow. This setting is optional. Select a data retrieval flow when the card shows data from a record that the flow returns. Select the data retrieval flow before you set the card's source record, so that the flow's outputs are available to select.
    5. If the card opens a flow, on the **Event** tab, select the flow to launch. Use a Data Capture Flow on a Data Capture Form card or a GX Background Flow on a Background Flow card. These cards require specific types of flows.
    6. On the **Fields** tab, set the card's properties. For property descriptions, see [Guided Experience Card Reference](https://help.salesforce.com/s/articleView?id=service.wfs_gx_card_reference.htm&release=264.0.0&type=5 "Each card is an action or a piece of information that the mobile worker sees on a step's screen. This reference lists each card's properties and considerations for Guided Experience screen flows and overview flows on Workforce Scheduling visits."). To check which cards are supported for visits, see [Guided Experience Feature and Card Support for Visits](https://help.salesforce.com/s/articleView?id=service.wfs_gx_feature_card_support.htm&release=264.0.0&type=5 "See which Guided Experience features and cards you can use with visits, online and offline.").
    7. Save the screen and the flow.
7. Activate the screen flow.

The Fire Inspection Review Screen flow is now ready to use in an interactive step.

## Example: Business Details Card

Add a Record Details card to show the fields of one record, such as the business that the inspector visits. In this example, the card shows the visit's account.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22337e277">Property</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22337e279">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d22337e277 ">Card</td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22337e279 ">Record Details</td>
              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d22337e277 ">API Name</td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22337e279 ">BusinessDetailsCard</td>
              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d22337e277 ">Data Retrieval Flow (Event tab)</td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22337e279 ">DRF Get Visit and Account</td>
              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d22337e277 ">API Name for Data Retrieval Flow (Event tab)</td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22337e279 ">A unique API name for this use of the data retrieval flow in the screen flow.</td>
              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d22337e277 ">Card Label</td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22337e279 ">Business Details</td>
              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d22337e277 ">Source Record</td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22337e279 ">The results of the card's data retrieval flow, and then varAccount. Select the screen &gt; DRF Get Visit and Account &gt; Results &gt; varAccount.</td>
              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d22337e277 ">Allow users to edit the record</td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22337e279 ">Cleared</td>
              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d22337e277 ">Allow View Full Record</td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22337e279 ">Selected</td>
              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d22337e277 ">Displayed Fields</td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22337e279 ">
                  <p>The fields that the inspector sees, such as Account Name and Phone.</p>
                  <p style="margin-bottom:0;">Encrypted text fields and geolocation fields aren't available in Displayed Fields.</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d22337e277 ">Show Field Labels</td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22337e279 ">Selected</td>
              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d22337e277 ">Hide Empty Fields</td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22337e279 ">Selected</td>
              </tr>
            </tbody>
          </table>

### Example: Prior Inspection Reports Card

Add a Related List of Attachments card to show the files attached to a record, such as prior inspection reports that are attached to the business. Mobile workers can preview files and view the full list. A card can't use another card's data retrieval flow output. To show the business's files, select a data retrieval flow on this card too. In this example, the card uses the same flow as the Record Details card.

 
| Property | Value |
| --- | --- |
| Card | Related List of Attachments |
| API Name | PriorInspectionReportsCard |
| Data Retrieval Flow (Event tab) | DRF Get Visit and Account |
| API Name for Data Retrieval Flow (Event tab) | A unique API name for this use of the data retrieval flow in the screen flow. |
| Card Label | Prior Inspection Reports |
| Source Record | The results of the card's data retrieval flow, and then varAccount. Select the screen > DRF Get Visit and Account > Results > varAccount. |
| File Type Filter | pdf. This setting is optional. Enter file extensions separated by commas, such as pdf,png. If blank, all files appear. |
| Sort Field | (Optional) The field to sort the files by. The list shows file fields, not fields of the source record. |
| Sort Order | Descending (the default). You can select Ascending or Descending. |
| Number of Records to Display | 3 (the default). A number from 1 through 15. |
| Allow View All | True (the default) |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)

Note Files aren't available offline. When the inspector is offline, the Prior Inspection Reports card can't show files. If inspectors need a report on site, have them open it while they still have a connection.

### Example: Fire Inspection Checklist Card

Add a Data Capture Form card so that the inspector completes a Data Capture form, such as a fire inspection checklist, as part of the step. To make this data available offline, see the Make Visit Data Available Offline for Guided Experience section in [Prepare Your Org and Mobile Workers for Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_prepare_org_mobile_workers.htm&release=264.0.0&type=5 "Set up your org and mobile workers so that guided experiences run in the Field Service mobile app, including offline. Turn on Performance Priming, give mobile workers the permissions they need, and make the visit's records available on the device.").

 
| Property | Value |
| --- | --- |
| Card | Data Capture Form |
| API Name | FireInspectionChecklistCard |
| Data Retrieval Flow (Event tab) | DRF Get Visit and Account |
| API Name for Data Retrieval Flow (Event tab) | A unique API name for this use of the data retrieval flow in the screen flow. |
| Data Capture Form (Event tab) | Fire Inspection Checklist (your Data Capture flow) |
| API name for the Data Capture form (Event tab) | A unique API name for this use of the Data Capture flow in the screen flow. |
| Card Label | Fire Inspection Checklist |
| Source Record | The results of the card's data retrieval flow, and then varVisit. Select the screen > DRF Get Visit and Account > Results > varVisit. |
| Card Description | A short instruction, such as Complete the checklist before you leave the site. |
| Launch Button Label | The text of the button that opens the form. You can change it. |
| Required Task | True (the default) |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)

Note A Data Capture Form card doesn't return the form's answers to the orchestration. For card details, see [Guided Experience Card Reference](https://help.salesforce.com/s/articleView?id=service.wfs_gx_card_reference.htm&release=264.0.0&type=5 "Each card is an action or a piece of information that the mobile worker sees on a step's screen. This reference lists each card's properties and considerations for Guided Experience screen flows and overview flows on Workforce Scheduling visits.").

Next, [Create a Guided Experience Overview Flow for Job Home](https://help.salesforce.com/s/articleView?id=service.wfs_gx_create_overview_flow.htm&release=264.0.0&type=5 "Create an overview flow to show mobile workers summary cards on Job Home for Workforce Scheduling. The overview stays available for the whole job, so mobile workers can check it at any point in a visit.").

#### See Also

- [Create a Data Retrieval Flow for a Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_create_data_retrieval_flow.htm&release=264.0.0&type=5 "Create a data retrieval flow for Guided Experience in Workforce Scheduling to fetch the records that a card shows to the mobile worker, such as the visit and the visit's account. The flow is read-only and runs each time the screen is shown or refreshed.")
- [Capture Data by Using Forms in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.wfs_data_capture_about.htm&release=264.0.0&type=5 "Data Capture creates dynamic forms that work online or offline in the Field Service mobile app. Build forms from reusable assessment questions that follow conditional logic, tailoring questions based on how a mobile worker answers earlier questions. With auto-save, mobile workers can navigate away from a form, and even close the app, without losing their work.")
- [Access Data Capture Forms During Visits in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.wfs_df_open_forms_with_app.htm&release=264.0.0&type=5 "Mobile workers can open Data Capture forms on a visit from a step in a guided experience in the Field Service mobile app. Learn how the Data Capture Form card and the Data Capture Form List card show forms, and which other launch points are available on a visit.")