---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cba5ff2c30cff3a57cfda33e18a88c612abacd02fbe4b4ec2097123752fdf120
title: Guided Experience Card Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_gx_card_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_gx_card_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8727aa571fa4fc341b94292221adb29bcf3d32141698a929fecb1fd94e67223b
description: Each card is an action or a piece of information that the mobile worker sees on a step's screen. This reference lists each card's properties and considerations for Guided Experience screen flows and overview flows on Workforce Scheduling visits.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Guided Experience Card Reference

Each card is an action or a piece of information that the mobile worker sees on a step's screen. This reference lists each card's properties and considerations for Guided Experience screen flows and overview flows on Workforce Scheduling visits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: Workforce Scheduling</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

- **[Screens, Tabs, and Names](https://help.salesforce.com/s/articleView?id=service.wfs_gx_card_reference.htm&release=264.0.0&type=5)**  
    Clarify card setup across screens and tabs.
- **[General Card Considerations](https://help.salesforce.com/s/articleView?id=service.wfs_gx_card_reference.htm&release=264.0.0&type=5)**  
    These considerations apply to cards for Guided Experience in general.
- **[Background Flow Card](https://help.salesforce.com/s/articleView?id=service.wfs_gx_card_reference.htm&release=264.0.0&type=5)**  
    Run a Guided Experience background flow when the mobile worker taps the card. The card is complete after one tap. The Background Flow Card is available in screen flows. It can be required.
- **[Confirm Record Details Card](https://help.salesforce.com/s/articleView?id=service.wfs_gx_card_reference.htm&release=264.0.0&type=5)**  
    Have the mobile worker review a record's details and confirm them. The Confirm Record Details Card is available in screen flows and can be required.
- **[Contact Card](https://help.salesforce.com/s/articleView?id=service.wfs_gx_card_reference.htm&release=264.0.0&type=5)**  
    Show a contact, with buttons to call, text, or email. A button is hidden when its field is blank. The Contact Card is available in screen flows and overview flows and can't be required.
- **[Data Capture Form Card](https://help.salesforce.com/s/articleView?id=service.wfs_gx_card_reference.htm&release=264.0.0&type=5)**  
    Open one Data Capture form, such as an inspection checklist for a visit. The card is complete when the mobile worker submits the form. Opening a form marks it as in progress. The Data Capture Form Card is available in screen flows and can be required.
- **[Data Capture Form List Card](https://help.salesforce.com/s/articleView?id=service.wfs_gx_card_reference.htm&release=264.0.0&type=5)**  
    List the Data Capture forms that are associated with a record, such as a visit. The card is complete when every required form is complete. The Data Capture Form List Card is available in screen flows and can be required.
- **[Lightning Quick Action Card](https://help.salesforce.com/s/articleView?id=service.wfs_gx_card_reference.htm&release=264.0.0&type=5)**  
    Open a Lightning web component quick action. Service appointments and work orders aren't supported for Lightning web component quick actions. The Lightning Quick Action Card is available in screen flows and overview flows. It can be required in screen flows.
- **[Location Card](https://help.salesforce.com/s/articleView?id=service.wfs_gx_card_reference.htm&release=264.0.0&type=5)**  
    Show an address, such as the visit's address, and open directions in the mobile worker's preferred maps app. Location Cards are available in screen flows and overview flows and can't be required.
- **[Record Details Card](https://help.salesforce.com/s/articleView?id=service.wfs_gx_card_reference.htm&release=264.0.0&type=5)**  
    Show the fields of one record, such as a visit or the visit's account. Optionally let the mobile worker edit the record or open the full record. The Record Details Card is available in screen flows and overview flows and can't be required.
- **[Related List of Attachments Card](https://help.salesforce.com/s/articleView?id=service.wfs_gx_card_reference.htm&release=264.0.0&type=5)**  
    Show files attached to a record, such as reports from prior inspections, with preview and View All. Files aren't available offline. The Related List of Attachments Card is available in screen flows and overview flows and can't be required.
- **[Related List of Records Card](https://help.salesforce.com/s/articleView?id=service.wfs_gx_card_reference.htm&release=264.0.0&type=5)**  
    Show records from a related list, such as a visit's related records. The Related List of Records Card is available in screen flows and overview flows and can't be required.

## Screens, Tabs, and Names

Clarify card setup across screens and tabs.

- A Guided Experience screen flow or overview flow has one Screen element. The Screen element's label doesn't appear in the mobile app.
- In screen flows, you can use Screen, Assignment, Formula, Variable, Choice, and record choice set resources. Cards get their data from data retrieval flows. Each card uses its own data retrieval flow. A card can't use the output of another card's data retrieval flow. Standard screen components and Get Records aren't supported in screen flows. For a visit, the data retrieval flow starts from the service appointment that Workforce Scheduling creates for the visit. See [Get Visit and Business License Data in a Data Retrieval Flow](https://help.salesforce.com/s/articleView?id=service.wfs_gx_get_visit_business_license_data.htm&release=264.0.0&type=5 "Extend a data retrieval flow to get more of a visit's records, such as the visit's account and contact, so that cards can show them. Then make sure each record is available offline.").
- To pass card outputs back to the orchestration, add an Assignment element after the Screen element.
- Each card's properties are on two tabs. The Fields tab has the card label, the source record, and the card's display and behavior properties, such as Required. The Event tab has the Data Retrieval Flow that the card runs to get its data and, on cards that open a flow, the flow to launch. Select the data retrieval flow on the Event tab before you set the source record, so that the flow's outputs are available to select.
- On cards that can be completed, the Required setting controls whether the mobile worker must complete the card before the step is complete. Set it to True or False, or select a Boolean variable. A screen field's own Required checkbox is ignored. In an overview flow, cards are informational, and the Required setting is ignored.

Several names identify the parts of a guided experience. Only some of them appear in the mobile app.

   
| Name | Where you set it | Who sees it | Example |
| --- | --- | --- | --- |
| Flow label | The Save dialog of each flow | Admins, in Setup and in Flow Builder pickers | Fire Inspection Review Screen |
| Card Label | The card's Fields tab. On a Confirm Record Details card, it's called Component Label. | Mobile workers, as the card title | Business Details |
| Card API Name | The card's API Name property | No one in the app. It's the card's identifier in the flow. | BusinessDetailsCard |
| Data Retrieval Flow | The card's Event tab | No one in the app | DRF Get Visit and Account |
| Step label | The GX Interactive Step in the orchestration | Mobile workers, as the step name on Job Home | Fire Inspection |

## General Card Considerations

These considerations apply to cards for Guided Experience in general.

- The mobile worker needs access to the records and fields that a card shows. Check that the inspector can read the visit and the records that the cards and forms use. If your org uses a private or read-only sharing model, check that appointment sharing gives mobile workers access to the records for the visits that they're assigned to. See [Use Status Categories to Share Appointments with Assigned Resources](https://help.salesforce.com/s/articleView?id=service.wfs_use_status_categories_share_appointments.htm&release=264.0.0&type=5 "Use status categories to give service resources access to the appointments that they're assigned to — directly or using the Salesforce calendar.").
- Work plans and Mobile Screen Flows aren't supported in Workforce Scheduling orgs, so the Work Plan card and Mobile Screen Flow aren’t supported.
- Guided Experience isn't supported for interactions.
- For other limits that apply to the Field Service mobile app with Workforce Scheduling, see [Field Service Mobile App Limitations for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_app_limitations.htm&release=264.0.0&type=5 "Review constraints for barcode scanning, inventory, knowledge, appointments, and work orders in the Field Service mobile app.").

## Background Flow Card

Run a Guided Experience background flow when the mobile worker taps the card. The card is complete after one tap. The Background Flow Card is available in screen flows. It can be required.

  
| Property | Tab | Description |
| --- | --- | --- |
| Card Label | Fields | Required. The card title. |
| Card Description | Fields | Optional. Text that appears on the card. |
| Launch Button Label | Fields | Required. The text of the button that runs the flow. The default is Open. |
| Required | Fields | Makes the card required. Set it to True or False, or select a Boolean variable. The default is True. |
| Data Retrieval Flow | Event | Optional. The flow that returns the card's record. |
| GX Background Flow | Event | Required. The active background flow to run. |

### Considerations for Background Flow

- The Field Service mobile app sets the flow's recordId variable to the ID of the visit's service appointment. See [Get Visit and Business License Data in a Data Retrieval Flow](https://help.salesforce.com/s/articleView?id=service.wfs_gx_get_visit_business_license_data.htm&release=264.0.0&type=5 "Extend a data retrieval flow to get more of a visit's records, such as the visit's account and contact, so that cards can show them. Then make sure each record is available offline.").
- Design the flow so that running it more than once gives the same result. A background flow that fails can run again, and changes made before a failure aren't rolled back.
- To change a visit's status, mobile workers use the status action on the visit's actions menu, which updates the service appointment.
- Changes that a flow makes to service appointment records bypass scheduling logic.

## Confirm Record Details Card

Have the mobile worker review a record's details and confirm them. The Confirm Record Details Card is available in screen flows and can be required.

  
| Property | Tab | Description |
| --- | --- | --- |
| Component Label | Fields | Required. The card title. |
| Source Record | Fields | Required. The record to confirm. |
| Confirm Button Label | Fields | Required. The default is Confirm. |
| Allow Record Edit | Fields | Lets the mobile worker edit the record. Off by default. |
| Allow Record View | Fields | Lets the mobile worker open the full record. Off by default. |
| Displayed Fields | Fields | Optional. The fields to show. Available after you set Source Record. If none are selected, the default compact layout is used. |
| Show Field Labels | Fields | Shows each field's label. On by default. |
| Required | Fields | Makes the card required. Set it to True or False, or select a Boolean variable. The default is True. |
| Data Retrieval Flow | Event | Optional. The flow that returns the card's record. |

### Considerations for Confirm Record Details

- When Allow Record Edit is on, edits save directly to the record. Changes made through a record page bypass scheduling logic, so don't give mobile workers edit access to fields that Workforce Scheduling manages, such as the visit's scheduled times.

## Contact Card

Show a contact, with buttons to call, text, or email. A button is hidden when its field is blank. The Contact Card is available in screen flows and overview flows and can't be required.

  
| Property | Tab | Description |
| --- | --- | --- |
| Card Label | Fields | Required. The card title. |
| Source Record | Fields | Required. Must be a contact. |
| Displayed Contact Fields | Fields | Required. 1 through 4 fields, shown in the order that you add them. Available after you set Source Record. |
| Card Description | Fields | Optional. Text that appears below the contact fields. If blank, no description appears. |
| Call Field | Fields | Optional. The phone field for the Call button. |
| Text Field | Fields | Optional. The phone field for the Text button. |
| Email Field | Fields | Optional. The email field for the Email button. |
| Data Retrieval Flow | Event | Optional. The flow that returns the card's record. |

### Considerations for Contact

- Give mobile workers Read access to Contact and to the Email, Name, Phone, Title, and Mobile fields. Without this access, the card can't show the contact. See [Give Mobile Workers Access to the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_worker_access.htm&release=264.0.0&type=5 "Assign Workforce Scheduling and Field Service Mobile licenses and permissions so workers can view work, get scheduled, and log in.").
- Guided Experience doesn't prime this card's data, so the card might not show the contact offline.
- If the card is empty, see [Troubleshoot Guided Experience for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_gx_troubleshoot.htm&release=264.0.0&type=5 "Fix common Guided Experience problems on Workforce Scheduling visits, such as a visit that opens its Details and Related tabs instead of Job Home, or a card that is empty. Each entry names who can check and fix the problem. Admins check setup, and you can pass the mobile worker steps on to the mobile worker.").

## Data Capture Form Card

Open one Data Capture form, such as an inspection checklist for a visit. The card is complete when the mobile worker submits the form. Opening a form marks it as in progress. The Data Capture Form Card is available in screen flows and can be required.

Mobile workers need the Manage Flow permission and the Data Capture permissions to complete this card. See [Assign Data Capture Permissions to Mobile Workers](https://help.salesforce.com/s/articleView?id=service.wfs_data_capture_assign_permissions.htm&release=264.0.0&type=5 "Give mobile workers access to Data Capture flows in the Field Service mobile app. Create a permission set that adds the Data Capture permissions, and then assign it to your mobile workers.") and the Give Mobile Workers Guided Experience Permissions section in [Prepare Your Org and Mobile Workers for Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_prepare_org_mobile_workers.htm&release=264.0.0&type=5 "Set up your org and mobile workers so that guided experiences run in the Field Service mobile app, including offline. Turn on Performance Priming, give mobile workers the permissions they need, and make the visit's records available on the device.").

  
| Property | Tab | Description |
| --- | --- | --- |
| Card Label | Fields | Required. The card title. |
| Source Record | Fields | Required. A visit, service appointment, work order, or work order line item. For a visit, use the visit. |
| Card Description | Fields | Optional. Text that appears on the card. |
| Launch Button Label | Fields | Required. The text of the button that opens the form. |
| Required Task | Fields | Makes the card required. Set it to True or False, or select a Boolean variable. The default is True. |
| Data Retrieval Flow | Event | Optional. The flow that returns the card's record. |
| Data Capture Form | Event | Required. The Data Capture flow for the form. |

### Considerations for Data Capture Form

- The card doesn't return the form's answers to the orchestration. After the device syncs, the responses are processed, and noncompliant answers to questions linked to regulatory codes create violations. See [Assessment Staged Data Records](https://help.salesforce.com/s/articleView?id=service.wfs_df_data_capture_assmt_staged_data_record.htm&release=264.0.0&type=5 "The assessment staged data record holds form responses until they're validated, so you can review and correct errors before the final records are created.") and [Regulatory Compliance and Automated Violations](https://help.salesforce.com/s/articleView?id=service.wfs_df_data_capture_regulatory_compliance.htm&release=264.0.0&type=5 "For regulatory inspections, Data Capture forms check work against regulatory codes, capture a compliance status for each question, and generate Regulatory Code Violation records automatically when a response is noncompliant.").
- When a screen flow includes this card, Performance Priming primes the form's Data Capture flow so that the mobile worker can open the form offline.
- If the form's questions use regulatory codes, prime the regulatory codes with Briefcase Builder. See [Data Capture Limitations and Guidelines](https://help.salesforce.com/s/articleView?id=service.wfs_data_capture_limitations.htm&release=264.0.0&type=5 "Data Capture has limitations and guidelines for offline data operations, performance, high-volume inspections, and permissions.").
- Create, Update, and Delete operations in a Data Capture flow run only while the mobile worker is online. See [Field Service Mobile App Limitations for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_app_limitations.htm&release=264.0.0&type=5 "Review constraints for barcode scanning, inventory, knowledge, appointments, and work orders in the Field Service mobile app.").
- Data Capture uses Discovery Framework. See [Set Up Data Capture in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.wfs_df_data_capture_setup_discovery_framework.htm&release=264.0.0&type=5 "Build Data Capture forms from Discovery Framework assessment questions in Flow Builder. Set up the framework, create assessment questions, build forms, and prime records for offline use.").

## Data Capture Form List Card

List the Data Capture forms that are associated with a record, such as a visit. The card is complete when every required form is complete. The Data Capture Form List Card is available in screen flows and can be required.

Mobile workers don't need the Manage Flow permission for this card.

  
| Property | Tab | Description |
| --- | --- | --- |
| Card Label | Fields | Required. The card title. |
| Source Record | Fields | Required. The record whose forms appear. For a visit, use the visit. |
| Required Task | Fields | Makes the card required. Set it to True or False, or select a Boolean variable. The default is True. |
| Data Retrieval Flow | Event | Optional. The flow that returns the card's record. |

### Considerations for Data Capture Form List

- The card lists the visit's Form records. Create the Form records before the visit, from the visit's Forms related list or with a record-triggered flow. See [Associate Data Capture Forms with Visits](https://help.salesforce.com/s/articleView?id=service.wfs_df_forms_with_visit.htm&release=264.0.0&type=5 "Associate Data Capture forms with a visit so that they appear in a Data Capture Form List card in a guided experience and in the visit's Forms related list. Add the Forms related list to the Visit page layout, and then create a form that links the visit to your Data Capture flow.").
- For a visit, this card is the main way that mobile workers open the forms that are associated with the visit. Each row shows the form's status: Not started, In progress, or Complete. See [Access Data Capture Forms During Visits](https://help.salesforce.com/s/articleView?id=service.wfs_df_open_forms_with_app.htm&release=264.0.0&type=5 "Mobile workers can open Data Capture forms on a visit from a step in a guided experience in the Field Service mobile app. Learn how the Data Capture Form card and the Data Capture Form List card show forms, and which other launch points are available on a visit.").

## Lightning Quick Action Card

Open a Lightning web component quick action. Service appointments and work orders aren't supported for Lightning web component quick actions. The Lightning Quick Action Card is available in screen flows and overview flows. It can be required in screen flows.

  
| Property | Tab | Description |
| --- | --- | --- |
| Card Label | Fields | Required. The card title. |
| Context Record | Fields | The record passed to the quick action. Required when the selected quick action needs a record. If blank, only quick actions that don't need a record are listed. |
| Lightning Web Component Quick Action | Fields | Required. The quick action to open. |
| Card Description | Fields | Optional. Text that appears on the card. |
| Launch Button Label | Fields | Required. The text of the button that opens the quick action. The default is Open. |
| Required | Fields | Makes the card required. Set it to True or False, or select a Boolean variable. The default is True. Not shown in overview flows. |
| Completion Status | Fields | A Boolean variable that shows whether the quick action is complete. Required when Required is True. Not shown in overview flows. |
| Data Retrieval Flow | Event | Optional. The flow that returns the card's record. |

### Considerations for Lightning Quick Action

- The card doesn't return outputs to the orchestration. To use the action's results later in the job, save values to records, and fetch them with a data retrieval flow.
- Lightning component and custom override quick actions aren't supported. Quick action values aren't updated when the mobile worker is offline. See [Field Service Mobile App Limitations for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_app_limitations.htm&release=264.0.0&type=5 "Review constraints for barcode scanning, inventory, knowledge, appointments, and work orders in the Field Service mobile app.").
- Implement state saving in Lightning web component actions so that mobile workers can do other work in the app while an action is running.

## Location Card

Show an address, such as the visit's address, and open directions in the mobile worker's preferred maps app. Location Cards are available in screen flows and overview flows and can't be required.

  
| Property | Tab | Description |
| --- | --- | --- |
| Card Label | Fields | Required. The card title. |
| Source Record | Fields | Optional. The record with the location. If blank, the address of the visit's service appointment is used. |
| Location | Fields | Optional. An address field or a latitude and longitude field. Available after you set Source Record. If blank, the address of the visit's service appointment is used. |
| Card Description | Fields | Optional. Text that appears below the map. If blank, no description appears. |
| Launch Button Label | Fields | The text of the button that opens directions. The default is Get Directions. |
| Data Retrieval Flow | Event | Optional. The flow that returns the card's record. |

### Considerations for Location

- The service appointment's address comes from the visit's Customer Address. See [Workforce Scheduling Visit Data Mapping](https://help.salesforce.com/s/articleView?id=service.wfs_aps_visit_service_appointment_mapping.htm&release=264.0.0&type=5 "Workforce Scheduling maps each field visit, such as an inspection, investigation, or a home visit to a service appointment so it can schedule, assign, and dispatch resources for visits.").
- To show maps and routes, turn on Send Geolocation and Map Data to Google and Apple. See [Configure Additional Basic Settings](https://help.salesforce.com/s/articleView?id=service.wfs_configure_basic_settings.htm&release=264.0.0&type=5 "Turn on optional Workforce Scheduling features, including approval-based absence blocking and geolocation data sharing with Google and Apple."). Before you turn it on, review the setting against your data residency and location-tracking requirements. See [Considerations for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_considerations.htm&release=264.0.0&type=5 "Review the considerations, supported scheduling methods, and appointment types that shape what you can schedule in Workforce Scheduling.").
- In some countries, driving directions aren't supported for Apple Maps or Google Maps. See [Field Service Mobile App Limitations for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_app_limitations.htm&release=264.0.0&type=5 "Review constraints for barcode scanning, inventory, knowledge, appointments, and work orders in the Field Service mobile app.").

## Record Details Card

Show the fields of one record, such as a visit or the visit's account. Optionally let the mobile worker edit the record or open the full record. The Record Details Card is available in screen flows and overview flows and can't be required.

  
| Property | Tab | Description |
| --- | --- | --- |
| Card Label | Fields | Required. The card title. |
| Source Record | Fields | Required. The record to show. If you change it, Displayed Fields is cleared. |
| Allow users to edit the record | Fields | Lets the mobile worker edit the record. Off by default. |
| Allow View Full Record | Fields | Lets the mobile worker open the full record. Off by default. |
| Displayed Fields | Fields | Optional. The fields to show. Available after you set Source Record. If none are selected, the default compact layout is used. Encrypted text and geolocation fields aren't available. |
| Show Field Labels | Fields | Shows each field's label. Off by default. |
| Hide Empty Fields | Fields | Hides fields with no value. On by default. |
| Data Retrieval Flow | Event | Optional. The flow that returns the card's record. |

### Considerations for Record Details

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)

Note If a card shows a visit, the visit's Status field can't be changed from the card. A visit's status follows its service appointment's status.

To show the record offline, make sure that it's available on the device. See the Make Visit Data Available Offline for Guided Experience section in [Prepare Your Org and Mobile Workers for Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_prepare_org_mobile_workers.htm&release=264.0.0&type=5 "Set up your org and mobile workers so that guided experiences run in the Field Service mobile app, including offline. Turn on Performance Priming, give mobile workers the permissions they need, and make the visit's records available on the device.").

## Related List of Attachments Card

Show files attached to a record, such as reports from prior inspections, with preview and View All. Files aren't available offline. The Related List of Attachments Card is available in screen flows and overview flows and can't be required.

  
| Property | Tab | Description |
| --- | --- | --- |
| Card Label | Fields | Required. The card title. |
| Source Record | Fields | Required. The record whose files appear. |
| File Type Filter | Fields | Optional. File extensions separated by commas, such as pdf,png. If blank, all files appear. |
| Sort Field | Fields | Optional. The file field to sort files by. |
| Sort Order | Fields | Ascending or Descending. The default is Descending. |
| Number of Records to Display | Fields | 1 through 15. The default is 3. |
| Allow View All | Fields | Lets the mobile worker see all files. On by default. |
| Data Retrieval Flow | Event | Optional. The flow that returns the card's record. |

### Considerations for Related List of Attachments

- Guided Experience doesn't prime this card's data. When the mobile worker is offline, the card can't show files. If inspectors need a report on site, have them open it while they still have a connection.
- If the card is empty online, check that files are attached to the source record and that the mobile worker can see them. See [Troubleshoot Guided Experience for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_gx_troubleshoot.htm&release=264.0.0&type=5 "Fix common Guided Experience problems on Workforce Scheduling visits, such as a visit that opens its Details and Related tabs instead of Job Home, or a card that is empty. Each entry names who can check and fix the problem. Admins check setup, and you can pass the mobile worker steps on to the mobile worker.").

## Related List of Records Card

Show records from a related list, such as a visit's related records. The Related List of Records Card is available in screen flows and overview flows and can't be required.

  
| Property | Tab | Description |
| --- | --- | --- |
| Card Label | Fields | Optional. The card title. |
| Source Record | Fields | Required. The record whose related list appears. If you change it, Related List is cleared. |
| Related List | Fields | Required. The related list to show. Available after you set Source Record. |
| Maximum Records Displayed | Fields | 1 through 15. The default is 3. |
| Allow Navigation to Record | Fields | Lets the mobile worker open a record from the list. Set it to True or False, or select a Boolean variable. The default is True. |
| Allow View All | Fields | Lets the mobile worker see the full list. Set it to True or False, or select a Boolean variable. The default is True. |
| Data Retrieval Flow | Event | Optional. The flow that returns the card's record. |

### Considerations for Related List of Records

- The related list must be on the mobile worker's page layout for the source record's object. Only the related lists on the layout are primed for offline use. If the page layouts for your visits or their parent records have no related lists, add the ones that the card shows.
- Related lists don't work offline when the records are primed with Briefcase Builder.
- In the Field Service mobile app, the Notes related list isn't supported, and related lists show up to 50 records. See [Field Service Mobile App Limitations for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_app_limitations.htm&release=264.0.0&type=5 "Review constraints for barcode scanning, inventory, knowledge, appointments, and work orders in the Field Service mobile app.").