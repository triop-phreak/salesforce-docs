---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df58298b9b63418a9860d92bac7c41afd4539de9a9bc66d520d19e7f3510c08f
title: Create a Data Retrieval Flow for a Guided Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_gx_create_data_retrieval_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_gx_create_data_retrieval_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2dfabefc80abb340bee530b514fd5637a89d6a9a00ffdcfc755b9eb80ea37e41
description: Create a data retrieval flow for Guided Experience in Workforce Scheduling to fetch the records that a card shows to the mobile worker, such as the visit and the visit's account. The flow is read-only and runs each time the screen is shown or refreshed.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Create a Data Retrieval Flow for a Guided Experience

Create a data retrieval flow for Guided Experience in Workforce Scheduling to fetch the records that a card shows to the mobile worker, such as the visit and the visit's account. The flow is read-only and runs each time the screen is shown or refreshed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: Workforce Scheduling</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34548e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34548e66 ">To create, edit, and activate flows:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34548e66 ">Manage Flow</td>
          </tr>
        </tbody>
      </table>

Before you begin, make sure that mobile workers can read the visit's service appointment, the visit, and the visit's account, including the fields that the flow gets. See the Give Mobile Workers Guided Experience Permissions section in [Prepare Your Org and Mobile Workers for Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_prepare_org_mobile_workers.htm&release=264.0.0&type=5 "Set up your org and mobile workers so that guided experiences run in the Field Service mobile app, including offline. Turn on Performance Priming, give mobile workers the permissions they need, and make the visit's records available on the device.").

A data retrieval flow is an autolaunched flow. It also runs again when a Lightning web component or a Data Capture form that was opened from the screen closes. Data retrieval flows can use Get Records, Assignment, Decision, Loop, and Subflow elements. A subflow must be another Guided Experience data retrieval flow.

For a visit, the Field Service mobile app passes the visit's service appointment to the flow, not the visit. Flow Builder adds two input variables to every data retrieval flow:

- **recordId**: The mobile app sets this variable to the ID of the visit's service appointment, which is the record that opened the job.
- **objectType**: The mobile app sets this variable to the object type of that record. Always start from recordId. Don't add your own record input variable.

In this example, the flow starts from the visit's service appointment, which Workforce Scheduling links to the visit, and gets the records that the cards show: the visit and the visit's account.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)

Note Don't use the service appointment's Parent Record field to find the visit. For a visit, Parent Record points to the work order that Workforce Scheduling creates for the visit.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. In the New Automation window, search for GX, and then select **Guided Experience Data Retrieval Flow**.
    
    ![New Automation window showing the Guided Experience Data Retrieval Flow type.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_gx_flow_types.png)
4. Create a record variable for the service appointment. In the Toolbox, click **New Resource**, enter these settings, and then click **Done**.
    
    - **Resource Type:** Variable
    - **API Name:** varServiceAppointment
    - **Data Type:** Record
    - **Object:** Service Appointment
5. Create a record variable for the visit.
    
    - **Resource Type:** Variable
    - **API Name:** varVisit
    - **Data Type:** Record
    - **Object:** Visit
    - **Available for output:** Selected
6. Create a record variable for the visit's account.
    
    - **Resource Type:** Variable
    - **API Name:** varAccount
    - **Data Type:** Record
    - **Object:** Account
    - **Available for output:** Selected
    
    ![New Resource settings for a record variable in a Guided Experience data retrieval flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_gx_data_retrieval_flow_var.png)
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_tip.png)
    
    Tip A card can use a variable only if it's marked Available for output. The variable's type matches the card property. For example, a card's Source Record needs a record variable.
7. Add a Get Records element that gets the service appointment, and label it Get Service Appointment. Enter these settings. The flow runs as the mobile worker.
    
    - **Object:** Service Appointment
    - **Filter condition:** Service Appointment ID Equals recordId
    - **How Many Records to Store:** Only the first record
    - **Where to Store Field Values:** Together in a record variable
    - **Record:** varServiceAppointment
    - **Fields:** Id and RelatedObjectId, the field that links the service appointment to the visit
    - ![Get Service Appointment settings in a Guided Experience data retrieval flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_gx_data_retrieval_flow_get_appt.png)
8. Add a Get Records element that gets the visit, and label it Get Visit. Use these values.
    
    - **Object:** Visit
    - **Filter condition:** Visit ID Equals varServiceAppointment > RelatedObjectId
    - **How Many Records to Store:** Only the first record
    - **Where to Store Field Values:** Together in a record variable
    - **Record:** varVisit
    - **Fields:** Id, Account ID
    
    ![Get Visit settings in a Guided Experience data retrieval flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_data_retrieval_flow_get_visit.png)
9. Add a Get Records element that gets the visit's account, and label it Get Account. Use these values.
    
    - **Object:** Account
    - **Filter condition:** Account ID Equals varVisit > Account ID
    - **How Many Records to Store:** Only the first record
    - **Where to Store Field Values:** Together in a record variable
    - **Record:** varAccount
    - **Fields:** Id
    
    ![Get Account settings in a Guided Experience data retrieval flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_gx_data_retrieval_flow_get_acct.png)
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_tip.png)
    
    Tip For the filter condition, select varVisit > Account ID as a text value, not an sObject reference. To tell them apart, look for the Aa icon.
10. Save the flow. For Flow Label, enter DRF Get Visit and Account. The flow label identifies the flow in Setup and in Flow Builder pickers. Mobile workers don't see it. Don't reuse the flow label value for a card label.
11. Activate the flow.

Offline, a data retrieval flow can get only the records that are on the device. Plan the records that each Get Records element reads. To get more visit records, such as the visit's contact or violations from prior inspections, see [Get Visit, Account, and Contact Data in a Data Retrieval Flow](https://help.salesforce.com/s/articleView?id=service.wfs_gx_get_visit_business_license_data.htm&release=264.0.0&type=5 "Extend a data retrieval flow to get more of a visit's records, such as the visit's account and contact, so that cards can show them. Then make sure each record is available offline.").

Next, [Create a Guided Experience Background Flow](https://help.salesforce.com/s/articleView?id=service.wfs_gx_create_background_flow.htm&release=264.0.0&type=5 "Create a background flow for Guided Experience in Workforce Scheduling that updates records without the mobile worker's involvement. A background flow runs when its stage starts or when the mobile worker taps a Background Flow card.").

- **[Get Visit, Account, and Contact Data in a Data Retrieval Flow](https://help.salesforce.com/s/articleView?id=service.wfs_gx_get_visit_business_license_data.htm&release=264.0.0&type=5)**  
    Extend a data retrieval flow to get more of a visit's records, such as the visit's account and contact, so that cards can show them. Then make sure each record is available offline.

#### See Also

- [Activate or Deactivate a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_activate.htm&type=5&language=en_US)
- [Workforce Scheduling Visit Data Mapping](https://help.salesforce.com/s/articleView?id=service.wfs_aps_visit_service_appointment_mapping.htm&release=264.0.0&type=5 "Workforce Scheduling maps each field visit, such as an inspection, investigation, or a home visit to a service appointment so it can schedule, assign, and dispatch resources for visits.")
- [Service Appointments, Visits, and Interactions in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_manage_sa_visits_interactions.htm&release=264.0.0&type=5 "Workforce Scheduling schedules work as Service Appointment, Visit, or Interaction records (objects). The record type reflects the type of work and where it happens. It determines which record you interact with directly.")
- [How Guided Experience Works with Visits](https://help.salesforce.com/s/articleView?id=service.wfs_gx_how_it_works.htm&release=264.0.0&type=5 "A guided experience connects to a visit through the visit's service appointment. Understand how a guided experience is assigned, how it gets visit data, and what mobile workers see when they open a visit.")
- [Prepare Your Org and Mobile Workers for Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_prepare_org_mobile_workers.htm&release=264.0.0&type=5 "Set up your org and mobile workers so that guided experiences run in the Field Service mobile app, including offline. Turn on Performance Priming, give mobile workers the permissions they need, and make the visit's records available on the device.")