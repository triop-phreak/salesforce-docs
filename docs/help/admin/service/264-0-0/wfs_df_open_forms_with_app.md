---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca1e350bd01b6d3445b46d4f4aea6a5c990dffbaf86a90e49b12d6646d29bada
title: Access Data Capture Forms During Visits in the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_df_open_forms_with_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_df_open_forms_with_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e57b292fe96792469af6754913e1ac1a40313cfe2ff25c39cfa3f771fd03d2ee
description: Mobile workers can open Data Capture forms on a visit from a step in a guided experience in the Field Service mobile app. Learn how the Data Capture Form card and the Data Capture Form List card show forms, and which other launch points are available on a visit.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Access Data Capture Forms During Visits in the Field Service Mobile App

Mobile workers can open Data Capture forms on a visit from a step in a guided experience in the Field Service mobile app. Learn how the Data Capture Form card and the Data Capture Form List card show forms, and which other launch points are available on a visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in orgs where Workforce Scheduling and Discovery Framework are enabled.</td></tr></tbody></table>

## Forms in Guided Experiences

Mobile workers can open Data Capture forms on a visit from a step in a guided experience. When you set up a guided experience, add a Data Capture Form card or a Data Capture Form List card to a screen in Flow Builder, and set the card's **Source Record** to the visit. When a mobile worker reaches that step, the card shows the form or forms to complete.

If a form is always required for a type of visit, use the Data Capture Form card. The card creates the form when the mobile worker starts it. If the forms that a visit needs vary from visit to visit, use the Data Capture Form List card. Then have office staff or dispatchers associate the forms that each visit needs.

## Data Capture Form Card

Use the Data Capture Form card to open one Data Capture form from a step in a guided experience. Configure these properties on the card within a GX Screen flow:

- **Data Capture Form**: The Data Capture flow that the card opens. This property is required. You can't save the flow until you select one.
- **Source Record**: The record that the form is associated with. Select the visit, for example from the output of the card's Data Retrieval Flow. The card also accepts service appointments, work orders, and work order line items. Other objects aren't supported.
- **Launch button label**: Optional. A custom label for the button that opens the form. If you leave it blank, the button shows **Start** for a new form and **Resume** for a form that's in progress.
- **Required Task**: Controls whether the card blocks the step until the form is complete.

With this card, you don't have to associate a form to the visit record ahead of time. When the mobile worker starts a new form, the card creates a form whose parent record is the **Source Record** and then opens it. When the mobile worker completes the form, the step records that the form is complete.

## Data Capture Form List Card

Use the Data Capture Form List card to show all of the forms that are associated with a visit. You can associate forms yourself, office staff or dispatchers can add them to the visit, or automation such as a record-triggered flow can create them. See [Associate Data Capture Forms with Visits](https://help.salesforce.com/s/articleView?id=service.wfs_df_forms_with_visit.htm&release=264.0.0&type=5 "Associate Data Capture forms with a visit so that they appear in a Data Capture Form List card in a guided experience and in the visit's Forms related list. Add the Forms related list to the Visit page layout, and then create a form that links the visit to your Data Capture flow.").

Configure these properties on the card within a GX Screen flow:

- **Source Record**: The record whose forms the card lists. Select the visit, for example from the output of the card's Data Retrieval Flow. The card also accepts service appointments, work orders, and work order line items. Other objects aren't supported.
- **Required Task**: Controls whether the card blocks the step until required forms are complete.

On the card, each form appears as a row that shows the form name and its status: Not started, In progress, or Complete.

Mobile workers tap a row to open the form. When they return to the step, the form's status is updated. If no forms are associated with the visit, the card shows an empty state.

When **Required Task** is true, mobile workers can't move forward or finish the step until every required form on the card is complete. When **Required Task** is false, the card doesn't block the step from completing.

## Forms Related List on the Visit Record

If you configure it as an admin, mobile workers can also open forms from the visit record. On a visit's **Related** tab, forms that are associated with the visit appear in the **Forms** related list. Mobile workers tap a form to open it. See [Learn About Schedule Tab Details for Visits and Interactions in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_config_schedule_list_overview.htm&release=264.0.0&type=5 "Review information about the Schedule tab and compact layout before you set it up. This layout option lets your mobile workers see visit and interaction fields on the Schedule tab. Workers can scan a mixed day of field visits and on-site appointments and see who they’re meeting, where, and what kind of work before they open a record.").

#### See Also

- [Associate Data Capture Forms with Visits](https://help.salesforce.com/s/articleView?id=service.wfs_df_forms_with_visit.htm&release=264.0.0&type=5 "Associate Data Capture forms with a visit so that they appear in a Data Capture Form List card in a guided experience and in the visit's Forms related list. Add the Forms related list to the Visit page layout, and then create a form that links the visit to your Data Capture flow.")
- [Data Capture Limitations and Guidelines](https://help.salesforce.com/s/articleView?id=service.wfs_data_capture_limitations.htm&release=264.0.0&type=5 "Data Capture has limitations and guidelines for offline data operations, performance, high-volume inspections, and permissions.")
- [Field Service Mobile App Limitations for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_app_limitations.htm&release=264.0.0&type=5 "Review constraints for barcode scanning, inventory, knowledge, appointments, and work orders in the Field Service mobile app.")
- [Considerations for Data Capture](https://help.salesforce.com/s/articleView?id=service.wfs_df_data_capture_considerations.htm&release=264.0.0&type=5 "Before you build Data Capture forms, understand the permissions, offline priming, and staged-data behavior that they require.")