---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 211ac9e00d4eff16637f0aabf712d1efb1be3ed7ec5c111fb4655448bd3c0244
title: Create a Guided Experience Overview Flow for Job Home
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_gx_create_overview_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_gx_create_overview_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b578585fb172319f8e1eeda1a7edbc0ed8348fa21cd1c05280202adcd0de74f3
description: Create an overview flow to show mobile workers summary cards on Job Home for Workforce Scheduling. The overview stays available for the whole job, so mobile workers can check it at any point in a visit.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Create a Guided Experience Overview Flow for Job Home

Create an overview flow to show mobile workers summary cards on Job Home for Workforce Scheduling. The overview stays available for the whole job, so mobile workers can check it at any point in a visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: Workforce Scheduling</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11677e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11677e66 ">To create, edit, and activate flows:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11677e66 ">Manage Flow</td>
          </tr>
        </tbody>
      </table>

An overview flow is optional. If you don't create one, Job Home has no Overview button. To give inspectors an Overview with the cards you choose, create a custom overview flow and select it in the orchestration's Job Overview setting.

An overview flow has one screen element. Overview cards are informational. Only some card types are available in overview flows. For the card types that you can use, see [Guided Experience Card Reference](https://help.salesforce.com/s/articleView?id=service.wfs_gx_card_reference.htm&release=264.0.0&type=5 "Each card is an action or a piece of information that the mobile worker sees on a step's screen. This reference lists each card's properties and considerations for Guided Experience screen flows and overview flows on Workforce Scheduling visits."). In an overview flow, a card's Required setting is ignored. One overview flow can serve more than one orchestration.

In this example, you create an overview that shows the business and the inspection site.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. In the New Automation window, search for GX, and then select **Guided Experience Overview Flow**.
4. Add a Screen element. For Label, enter Job Home View, and then click Done.
5. Open the Screen element. From the Components pane, drag **Record Details** onto the screen. For API Name, enter BusinessOverviewCard.
6. On the **Event** tab, for Data Retrieval Flow, select **DRF Get Visit and Account**, and enter a unique API name.
7. On the **Fields** tab, set these properties.
    
    - **Card Label:** Business Overview
    - **Source Record:** The results of the card's data retrieval flow, and then varAccount. Select the screen, DRF Get Visit and Account, Results, then varAccount.
    - **Allow users to edit the record:** Cleared
    - **Allow View Full Record:** Selected
    - **Displayed Fields:** The fields that the inspector reviews from Job Home, such as Account Name and Phone
    - **Show Field Labels:** Selected
    - **Hide Empty Fields:** Selected
8. From the Components pane, drag **Location** onto the screen, below the Business Overview card. For API Name, enter InspectionSiteCard.
9. On the **Fields** tab, for Card Label, enter Inspection Site.
10. Leave Source Record and Location blank, so that the card uses the service appointment's address.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)
    
    Note Workforce Scheduling syncs that address from the visit's address.
11. Leave Launch Button Label as Get Directions.
12. Save the flow. For Flow Label, enter GX License Overview.
13. Activate the flow.

To use the overview, select it in the orchestration's Job Overview setting. Job Home then shows an Overview button, which opens the Business Overview and Inspection Site cards.

Next, [Create a Guided Experience Orchestration](https://help.salesforce.com/s/articleView?id=service.wfs_gx_create_orchestration.htm&release=264.0.0&type=5 "Create an orchestration for Workforce Scheduling that connects stages and steps into one job for a visit. Mobile workers follow the job step by step in the Field Service mobile app.").

#### See Also

- [Create a Data Retrieval Flow for a Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_create_data_retrieval_flow.htm&release=264.0.0&type=5 "Create a data retrieval flow for Guided Experience in Workforce Scheduling to fetch the records that a card shows to the mobile worker, such as the visit and the visit's account. The flow is read-only and runs each time the screen is shown or refreshed.")
- [How Guided Experience Works with Visits](https://help.salesforce.com/s/articleView?id=service.wfs_gx_how_it_works.htm&release=264.0.0&type=5 "A guided experience connects to a visit through the visit's service appointment. Understand how a guided experience is assigned, how it gets visit data, and what mobile workers see when they open a visit.")
- [Field Service Mobile App Limitations for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_app_limitations.htm&release=264.0.0&type=5 "Review constraints for barcode scanning, inventory, knowledge, appointments, and work orders in the Field Service mobile app.")