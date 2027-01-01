---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f16298300c478f7dfe76f75f97b4d44c6f3041392d820ddc7b4c6d84aaf4daed
title: Get Visit, Account, and Contact Data in a Data Retrieval Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_gx_get_visit_business_license_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_gx_get_visit_business_license_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 964e3b7a097e2b8678233a75accff52cc5a4b52a490d260bab8b8f9b46a87a4d
description: Extend a data retrieval flow to get more of a visit's records, such as the visit's account and contact, so that cards can show them. Then make sure each record is available offline.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Get Visit, Account, and Contact Data in a Data Retrieval Flow

Extend a data retrieval flow to get more of a visit's records, such as the visit's account and contact, so that cards can show them. Then make sure each record is available offline.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: Workforce Scheduling</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21094e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21094e66 "><strong>To create, edit, and activate flows:</strong></td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21094e66 ">Manage Flow</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21094e66 ">To add related lists to page layouts and create Briefcase Builder rules:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21094e66 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

Before you begin, make sure that mobile workers can read the visit's service appointment, the visit, and each record that the flow gets, including the fields that it gets. The flow runs as the mobile worker. See the Give Mobile Workers Guided Experience Permissions section in [Prepare Your Org and Mobile Workers for Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_prepare_org_mobile_workers.htm&release=264.0.0&type=5 "Set up your org and mobile workers so that guided experiences run in the Field Service mobile app, including offline. Turn on Performance Priming, give mobile workers the permissions they need, and make the visit's records available on the device.").

When a mobile worker taps a visit on the Schedule tab, the Field Service mobile app passes the visit's service appointment to each card's data retrieval flow in the recordId variable. To show the visit and the records around it, the flow gets each record in turn, starting from that service appointment. This topic extends the data retrieval flow in [Create a Data Retrieval Flow for a Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_create_data_retrieval_flow.htm&release=264.0.0&type=5 "Create a data retrieval flow for Guided Experience in Workforce Scheduling to fetch the records that a card shows to the mobile worker, such as the visit and the visit's account. The flow is read-only and runs each time the screen is shown or refreshed."). The flow gets each record in turn, starting from the visit's service appointment, which the app passes in the recordId variable.

The Data Path for a Visit  
| Record | How the flow gets it |
| --- | --- |
| The visit's service appointment | recordId |
| Visit | The service appointment field that links it to the visit |
| The visit's account | The visit's Account ID field |
| The visit's contact | The service appointment's Contact ID field |
| Records related to the account, such as prior visits or prior violations | A related list on the account. The flow doesn't need to get them. |

1. Open the data retrieval flow that you created in [Create a Data Retrieval Flow for a Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_create_data_retrieval_flow.htm&release=264.0.0&type=5 "Create a data retrieval flow for Guided Experience in Workforce Scheduling to fetch the records that a card shows to the mobile worker, such as the visit and the visit's account. The flow is read-only and runs each time the screen is shown or refreshed.") or create one by following the instructions in that topic. The flow gets the service appointment, the visit, and the visit's account.
2. To create a record variable, in the Toolbox, click **New Resource**. Use these settings.
    
    - **Resource Type:** Variable
    - **API Name:** varContact
    - **Data Type:** Record
    - **Object:** Contact
    - **Available for output:** Selected
3. Open the Get Service Appointment element. In Fields, add Contact ID.
4. To show the person in charge on a Contact or Confirm Record Details card, below Get Account, add a Get Records element that gets the contact, and label it Get Contact. In this example, the person in charge is the service appointment's contact.
    
    - **Object:** Contact
    - **Filter condition:** Contact ID Equals varServiceAppointment > Contact ID
    - **How Many Records to Store:** Only the first record
    - **Where to Store Field Values:** Together in a record variable
    - **Record:** varContact
    - **Fields:** Id, Name, Title, Phone, MobilePhone, Email
    
    ![Get Contact settings in a Guided Experience data retrieval flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_gx_data_retrieval_get_contact.png)
5. Save the flow as a new version, and then activate it.
6. To show records that are related to the account, such as prior visits or prior violations, add a Related List of Records card to the screen flow. See [Create a Guided Experience Screen Flow and Add Cards](https://help.salesforce.com/s/articleView?id=service.wfs_gx_create_screen_flow.htm&release=264.0.0&type=5 "A Guided Experience screen flow for Workforce Scheduling defines the single screen of cards that a mobile worker sees for one step of a visit's guided experience. Create the screen flow, and then add cards to its screen. A screen flow has one Screen element, and the Screen element holds only Guided Experience cards.") for more information. Set its Source Record to varAccount, and then select the related list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)
    
    Note The related list must be on the mobile worker's page layout for the source record's object. See the Related List of Records Card section in [Guided Experience Card Reference](https://help.salesforce.com/s/articleView?id=service.wfs_gx_card_reference.htm&release=264.0.0&type=5 "Each card is an action or a piece of information that the mobile worker sees on a step's screen. This reference lists each card's properties and considerations for Guided Experience screen flows and overview flows on Workforce Scheduling visits.").
7. Make sure that the contact is on the device. Offline, a data retrieval flow can get only the records that are on the device. See the Make Visit Data Available Offline for Guided Experience section in [Prepare Your Org and Mobile Workers for Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_prepare_org_mobile_workers.htm&release=264.0.0&type=5 "Set up your org and mobile workers so that guided experiences run in the Field Service mobile app, including offline. Turn on Performance Priming, give mobile workers the permissions they need, and make the visit's records available on the device.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)
    
    Note Guided Experience doesn't prime Contact card data, so the Contact card can fail to show the contact offline.

Cards that use the flow can show the visit and its related records. In each card, select the flow on the Event tab, and then set the card's Source Record to the flow's output variable, such as varVisit or varAccount.

#### See Also

- [Workforce Scheduling Visit Data Mapping](https://help.salesforce.com/s/articleView?id=service.wfs_aps_visit_service_appointment_mapping.htm&release=264.0.0&type=5 "Workforce Scheduling maps each field visit, such as an inspection, investigation, or a home visit to a service appointment so it can schedule, assign, and dispatch resources for visits.")
- [Use Briefcase Builder with Field Service for Offline Work](https://help.salesforce.com/s/articleView?id=service.mfs_offline_briefcase.htm&type=5&language=en_US)
- [Set Up Regulatory Compliance and Automated Violations](https://help.salesforce.com/s/articleView?id=service.wfs_df_data_capture_regulatory_compliance_setup.htm&release=264.0.0&type=5 "Create the regulatory codes your inspections check against, define the compliance statuses that represent a failure, and associate codes with questions. Inspections then generate Regulatory Code Violation records automatically.")