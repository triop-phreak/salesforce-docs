---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39eb967bc78f109fce7f0c510e3bdef01631e702becffede38fab06ce1ef47e2
title: Create a Guided Experience Background Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_gx_create_background_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_gx_create_background_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d96d43f05ea460a510876a040949a9a5f862573e81b93ee0cbc3e72cddbbe1d5
description: Create a background flow for Guided Experience in Workforce Scheduling that updates records without the mobile worker's involvement. A background flow runs when its stage starts or when the mobile worker taps a Background Flow card.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Create a Guided Experience Background Flow

Create a background flow for Guided Experience in Workforce Scheduling that updates records without the mobile worker's involvement. A background flow runs when its stage starts or when the mobile worker taps a Background Flow card.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: Workforce Scheduling</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30878e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30878e66 ">To create, edit, and activate flows:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30878e66 ">Manage Flow</td>
          </tr>
        </tbody>
      </table>

Before you begin, check that mobile workers have access to the records and fields that the flow reads and changes. See the Give Mobile Workers Guided Experience Permissions section in [Prepare Your Org and Mobile Workers for Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_prepare_org_mobile_workers.htm&release=264.0.0&type=5 "Set up your org and mobile workers so that guided experiences run in the Field Service mobile app, including offline. Turn on Performance Priming, give mobile workers the permissions they need, and make the visit's records available on the device.").

A background flow runs in one of two ways:

- As a GX Background Step, which starts automatically when its stage starts. Mobile workers don't see background steps.
- From a Background Flow card, which runs the flow when the mobile worker taps the card.

A visit's status follows its service appointment's status. To change a visit's status in a background flow, update the Status field on the visit's service appointment.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. In the New Automation window, search for GX, and then select **Guided Experience Background Flow**.
4. Create a record variable for the service appointment. In the Toolbox, click **New Resource**, enter these settings, and then click **Done**.
    
    - **Resource Type:** Variable
    - **API Name:** varServiceApppointment
    - **Data Type:** Record
    - **Object:** Service Appointment
5. Add a Get Records element that gets the service appointment, and label it Get Service Appointment. Enter these settings.
    
    - **Object:** Service Appointment
    - **Filter condition:** Service Appointment ID Equals recordId
    - **How Many Records to Store:** Only the first record
    - **Where to Store Field Values:** Together in a record variable
    - **Record:** varServiceAppointment
    - **Field:** Id, RelatedObjectId
    
    ![Get Service Appointment settings in a Guided Experience background flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_gx_background_flow_get_appt.png)
6. After the Get Records element, add a Decision element. Add an outcome labeled Is Dispatched.
7. For **Condition Requirements to Execute Outcome**, select **All Conditions Are Met (AND)**, and set the condition varServiceAppointment > Status Equals Dispatched. Leave the default outcome empty, so that a service appointment with any other status doesn’t change.
8. On the Is Dispatched path, add an Update Records element, and select **Specify conditions to identify records, and set fields individually**.
9. For **Object**, select **Service Appointment**, and filter the records so that **Service Appointment ID** Equals **recordId**. To update the service appointment status, set the **Status** field to In Progress.
    
    ![The Flow Builder canvas showing a Get Records element for the service appointment, a Decision element with an Is Dispatched outcome, and an Update Records element that sets Status to In Progress on that outcome.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_gx_background_flow.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)
    
    Note In a background flow, update only the fields that the job needs, such as the service appointment's Status field. Don't update fields that the scheduling engine owns, such as Scheduled Start, Scheduled End, or the assigned resource.
10. Save the flow. For **Flow Label**, enter BGF Update Appointment Status.
11. Activate the flow.
    
    To run the flow when a stage starts, add it to the orchestration as a GX Background Step. See [Create a Guided Experience Orchestration](https://help.salesforce.com/s/articleView?id=service.wfs_gx_create_orchestration.htm&release=264.0.0&type=5 "Create an orchestration for Workforce Scheduling that connects stages and steps into one job for a visit. Mobile workers follow the job step by step in the Field Service mobile app."). To run it when the mobile worker taps a card, add a Background Flow card to a screen flow. See the Background Flow Card section in [Guided Experience Card Reference](https://help.salesforce.com/s/articleView?id=service.wfs_gx_card_reference.htm&release=264.0.0&type=5 "Each card is an action or a piece of information that the mobile worker sees on a step's screen. This reference lists each card's properties and considerations for Guided Experience screen flows and overview flows on Workforce Scheduling visits.").

Next, [Create a Guided Experience Screen Flow and Add Cards](https://help.salesforce.com/s/articleView?id=service.wfs_gx_create_screen_flow.htm&release=264.0.0&type=5 "A Guided Experience screen flow for Workforce Scheduling defines the single screen of cards that a mobile worker sees for one step of a visit's guided experience. Create the screen flow, and then add cards to its screen. A screen flow has one Screen element, and the Screen element holds only Guided Experience cards.").

#### See Also

- [Flow Orchestration Background Steps](https://help.salesforce.com/s/articleView?id=platform.orchestrator_concepts_steps_background.htm&type=5&language=en_US)
- [Considerations and Limitations for Guided Experience with Visits](https://help.salesforce.com/s/articleView?id=service.wfs_gx_considerations.htm&release=264.0.0&type=5 "Understand what Guided Experience supports for visits, and what it doesn't, so that you can design Workforce Scheduling jobs that work in the Field Service mobile app. This topic covers considerations and limitations for setup, building, running, offline use, and deployment.")
- [Workforce Scheduling Visit Data Mapping](https://help.salesforce.com/s/articleView?id=service.wfs_aps_visit_service_appointment_mapping.htm&release=264.0.0&type=5 "Workforce Scheduling maps each field visit, such as an inspection, investigation, or a home visit to a service appointment so it can schedule, assign, and dispatch resources for visits.")
- [Create Service Appointment Statuses](https://help.salesforce.com/s/articleView?id=service.wfs_create_service_appointment_statuses.htm&release=264.0.0&type=5 "Define the statuses a service appointment moves through, and map each status to a status category that reflects its stage.")