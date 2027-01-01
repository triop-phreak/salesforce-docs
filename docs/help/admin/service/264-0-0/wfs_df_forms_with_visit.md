---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7be40f1d1b1f1977ce31ae698609c78b6a6ce96d37b5af9555000b6d04682e9
title: Associate Data Capture Forms with Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_df_forms_with_visit.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_df_forms_with_visit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03b2defe8008ce5d70e0405dde97562851e476e3e4f0495ef63b6a56d7f0b1ce
description: Associate Data Capture forms with a visit so that they appear in a Data Capture Form List card in a guided experience and in the visit's Forms related list. Add the Forms related list to the Visit page layout, and then create a form that links the visit to your Data Capture flow.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Associate Data Capture Forms with Visits

Associate Data Capture forms with a visit so that they appear in a Data Capture Form List card in a guided experience and in the visit's Forms related list. Add the Forms related list to the Visit page layout, and then create a form that links the visit to your Data Capture flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in orgs where Workforce Scheduling and Discovery Framework are enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18977e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18977e72 ">To add related lists to page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18977e72 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18977e72 ">To associate a Data Capture flow with a Visit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18977e72 ">Manage Flows</td>

          </tr>
        </tbody>
      </table>

Before you begin, [build and activate a Data Capture form](https://help.salesforce.com/s/articleView?id=service.wfs_df_data_capture_build_forms.htm&release=264.0.0&type=5 "Create forms with the Data Capture Flow process type in Flow Builder. Add assessment questions, organize them into sets and categories, set properties and conditional logic, and preview questions without leaving Flow Builder."). Then make sure that the mobile workers who open forms have access to the Form object. See [Assign Data Capture Permissions to Mobile Workers](https://help.salesforce.com/s/articleView?id=service.wfs_data_capture_assign_permissions.htm&release=264.0.0&type=5 "Give mobile workers access to Data Capture flows in the Field Service mobile app. Create a permission set that adds the Data Capture permissions, and then assign it to your mobile workers.").

A form links a parent record to a Data Capture flow. In Workforce Scheduling, the parent record is often the visit. Each form has a name, a parent record, and an action definition, which is the Data Capture flow that opens when a mobile worker launches the form.

Forms that you associate with a visit appear in two places in the Field Service mobile app:

- In a Data Capture Form List card in a guided experience, when the card's **Source Record** is the visit. This is the main way that mobile workers open forms on a visit.
- In the Forms related list on the visit's **Related** tab.

Use this procedure when the forms that a visit needs vary from visit to visit, or when you want forms to appear in the Forms related list. If a form is always needed at a step, you can use a Data Capture Form card instead. The Data Capture Form card creates the form when the mobile worker starts it, so you don't create the form ahead of time.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)

Note To add a Data Capture Form card or a Data Capture Form List card to a guided experience screen, see [Access Data Capture Forms During Visits in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.wfs_df_open_forms_with_app.htm&release=264.0.0&type=5 "Mobile workers can open Data Capture forms on a visit from a step in a guided experience in the Field Service mobile app. Learn how the Data Capture Form card and the Data Capture Form List card show forms, and which other launch points are available on a visit.").

## Add the Forms Related List to the Visit Page Layout

Add the Forms related list to the Visit page layout that your mobile workers use.

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. Select **Visit**, and then select **Page Layouts**.
3. To find the layout that your mobile workers use, click **Page Layout Assignment**, and check which layout is assigned to their profiles and the visit record type.
4. Open that page layout.
5. Click **Related Lists**, and then drag **Forms** to the layout.
6. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)
    
    Note By default, the fields on the Form object are visible and editable for the Standard User, System Administrator, Contract Manager, Solution Manager, and Marketing User standard profiles. If your users have other profiles, such as custom Workforce Scheduling profiles, set field-level security for the **Name**, **Parent Record**, and **Action Definition** fields. See [Field Permissions](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&language=en_US).

## Associate a Form to a Visit

1. From the App Launcher, find and select **Visits**.
2. Open the visit that you want to add a form to.
3. On the **Related** tab, in the **Forms** related list, click **New**.
4. For **Name**, enter a name for the form.
    
    Mobile workers see this name in the Data Capture Form List card and in the Forms related list, so use a name that describes the inspection or checklist, such as Fire Safety Inspection.
5. For **Parent Record**, make sure that the visit is selected.
    
    When you create the form from the visit's Forms related list, this field is filled in for you.
6. For **Action Definition**, select the Data Capture flow.
    
    Select a flow that was created with the Data Capture Flow process type and has an active version. If the flow doesn't appear, open it in Flow Builder and activate it.
7. (Optional) Mark the form as required, and set the order that it appears in.
    
    In a Data Capture Form List card, when the card's **Required Task** property is selected, mobile workers can't move forward or finish the step until required forms are complete. Forms are listed by their execution order. To change these settings, use the form's **Required** and **Execution Order** fields.
8. Save your changes.
    
    The form appears in the Forms related list on the visit, and in any Data Capture Form List card whose **Source Record** is the visit.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)
    
    Note You can automate this procedure by creating a record-triggered flow that associates a form with a visit when the visit is created. See [Triggers for Autolaunched Flows](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger.htm&language=en_US). Test that forms created by the flow appear in the mobile app after the visit is scheduled and assigned.

## Test the Form in the Field Service Mobile App

To test the form, make sure that the mobile app is version 264 or later. If you don't use a guided experience, test from the visit record instead. After you tap the visit, on the **Related** tab, in the **Forms** related list, tap the form.

1. While the device is online, log in as a mobile worker who's assigned to the visit's service appointment. If the mobile worker is already logged in, log out of the app, and then log in again.
2. On the Schedule tab, tap the visit to start the guided experience for the visit.
3. Go to the step that contains the Data Capture Form List card.
4. Check that the form appears on the card with the name that you entered and a status of Not started.
5. Tap the form's row to open it.

#### See Also

- [Build Data Capture Forms with Question Sets](https://help.salesforce.com/s/articleView?id=service.wfs_df_data_capture_build_forms.htm&release=264.0.0&type=5 "Create forms with the Data Capture Flow process type in Flow Builder. Add assessment questions, organize them into sets and categories, set properties and conditional logic, and preview questions without leaving Flow Builder.")
- [Assign Data Capture Permissions to Mobile Workers](https://help.salesforce.com/s/articleView?id=service.wfs_data_capture_assign_permissions.htm&release=264.0.0&type=5 "Give mobile workers access to Data Capture flows in the Field Service mobile app. Create a permission set that adds the Data Capture permissions, and then assign it to your mobile workers.")
- [What Are Workforce Scheduling Visits](https://help.salesforce.com/s/articleView?id=service.wfs_manage_visits_what.htm&release=264.0.0&type=5 "A Visit is a record that represents field work performed at a constituent or customer location or another external site. Workforce Scheduling creates a background Service Appointment and Work Order for each Visit — the scheduling engine acts on those underlying records, which syncs automatically with the Visit.")
- [Access Data Capture Forms During Visits in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.wfs_df_open_forms_with_app.htm&release=264.0.0&type=5 "Mobile workers can open Data Capture forms on a visit from a step in a guided experience in the Field Service mobile app. Learn how the Data Capture Form card and the Data Capture Form List card show forms, and which other launch points are available on a visit.")