---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb0fefc679ec107b1680b1818ef45ac68e74b432e06f406823f87c71e87f1ef8
title: Set Up the Operations Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_ops_set_up_operations_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_ops_set_up_operations_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66fd3a12bd09417513995c1985f55f918c2e3345a95d49b37bc57b3af81e5cc4
description: Set up the Operations Console Gantt for your dispatchers by choosing which territory members, week start, popover fields, and labels they see. Then set the default scheduling policy for scheduling and optimization.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Set Up the Operations Console

Set up the Operations Console Gantt for your dispatchers by choosing which territory members, week start, popover fields, and labels they see. Then set the default scheduling policy for scheduling and optimization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Set up the Operations Console for your dispatchers in these ways:

- [Show secondary service territory members](https://help.salesforce.com/s/articleView?id=service.wfs_ops_set_up_operations_console.htm&release=264.0.0&type=5 "Define whether to show secondary territory members on the Gantt.") on the Gantt.
- [Define the start of the week](https://help.salesforce.com/s/articleView?id=service.wfs_ops_set_up_operations_console.htm&release=264.0.0&type=5 "Define which day the Gantt starts on. The default is Monday.") that the Gantt shows.
- [Define the default scheduling policy](https://help.salesforce.com/s/articleView?id=service.wfs_ops_set_up_operations_console.htm&release=264.0.0&type=5 "Select the default scheduling policy to use for scheduling and optimizing appointments from the Operations Console.") for scheduling and optimization.
- [Configure Operations Console popovers](https://help.salesforce.com/s/articleView?id=service.wfs_ops_set_up_operations_console.htm&release=264.0.0&type=5 "Choose which fields dispatchers see when they hover over service appointments, interactions, visits, shifts, service resources, and resource absences on the Gantt.") to choose the fields that appear when dispatchers hover over records on the Gantt.
- [Populate Gantt labels](https://help.salesforce.com/s/articleView?id=service.wfs_ops_set_up_operations_console.htm&release=264.0.0&type=5 "Change the background color and the labels for individual service appointments on the Gantt, or automate labels for many records.") for individual service appointments, or automate labels for service appointments, resource absences, and service resources.

## Show Secondary Service Territory Members on the Gantt

Define whether to show secondary territory members on the Gantt.

If your org works with secondary territories, we recommend turning on Show Secondary Territory Members on Gantt for maximum visibility.

1. From Setup, in the Quick Find box, enter Console Settings, and then select **Console Settings**.
2. Turn on **Show Secondary Territory Members on Gantt**.

## Define the Start of the Week

Define which day the Gantt starts on. The default is Monday.

1. From Setup, in the Quick Find box, enter Console Settings, and then select **Console Settings**.
2. From **Start of week**, select a day.

## Define the Default Scheduling Policy

Select the default scheduling policy to use for scheduling and optimizing appointments from the Operations Console.

Dispatchers can change the [scheduling policy](https://help.salesforce.com/s/articleView?id=service.wfs_policies_manage.htm&release=264.0.0&type=5 "Scheduling policies combine work rules and service objectives to control which resources and time slots Workforce Scheduling assigns to each appointment. Work rules decide who’s eligible, and service objectives decide who’s the best fit. During scheduling and optimization, the engine applies these criteria against factors like resource skills, travel time, and urgency to make sure the right person is assigned to the right job efficiently.") from the Operations Console toolbar, as needed.

1. From Setup, in the Quick Find box, enter Console Settings, and then select **Console Settings**.
2. From **Scheduling policy**, select a policy.

## Configure Operations Console Popovers

Choose which fields dispatchers see when they hover over service appointments, interactions, visits, shifts, service resources, and resource absences on the Gantt.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26636e273">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26636e273 ">To create and edit Lightning pages in the Lightning App Builder in
                Setup:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26636e273 ">View Setup and Configuration system permission AND Customize
                Application</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26636e273 ">To customize page layouts:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26636e273 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

When dispatchers hover over a record on the Gantt, a popover opens with a summary of the record. The default popovers sometimes don't show the information that your dispatchers need to decide how to schedule an appointment. For example, they don't show custom fields by default. To show additional information, such as the Phone field, a Display Label field, or a custom field, use Lightning App Builder. Define fields for service appointments, interactions, visits, shifts, service resources, and resource absences.

Popovers show the customized fields only in the Lightning app that uses your page. Other apps, including the default Operations Console, keep the default fields. To show different fields to different dispatchers, create multiple pages and apps, each with its own field selections.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)

Note Popovers work only for the objects that appear in the Operations Console. You can't add popovers for other objects to the Popover Fields Configuration pane.

1. From Setup, in the Quick Find box, enter Lightning App Builder, and then select **Lightning App Builder**.
2. Click **New**.
3. Select **App Page**, and then click **Next**.
4. Enter a name for the page, and then click **Next**.
5. Select **One Region**, and then click **Done**.
6. From the Components tab, drag the Operations Console component onto the canvas.
    
    The Popover Fields Configuration pane shows the objects that you can configure.
    
    ![The Lightning App Builder canvas with the Popover Fields Configuration pane on the right, which lists the objects that you can configure](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_ops_popover_fields_configuration.png)
7. For each object, select the fields to show in the popover and the order that they appear in.
    
    1. Click **Select Fields**.
    2. Move the fields that you want to show from **Available Fields** to **Selected Fields**.
    3. Move the fields that you don't want to show from **Selected Fields** to **Available Fields**.
    4. Save your changes.
    
    ![The Select Fields window with the Available Fields and Selected Fields lists](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_ops_popover_select_fields.png)
    
    Each field appears in the popover according to its field type.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)
    
    Note
    
    You can't remove these fields from popovers:
    
    - On-site service appointments: Scheduled Start, Scheduled End, and Assigned Resource
    - Field service appointments: Scheduled Start, Scheduled End, Travel Time To, Travel Time From, and Assigned Resource
    - Interactions: Scheduled Start, Scheduled End, and Assigned Resource
    - Visits: Scheduled Start, Scheduled End, and Assigned Resource
    - Shifts: Start Time, End Time, and Assigned Resource
    - Resource absences: Start, End, and Resource Name
8. Click **Save**, and then click **Activate**.
9. Enter a name for the page that you created, and then click **Save**.
    
    The name that you save is how the app appears in the list of apps, so enter a meaningful name.
10. Click **Save**, and then click **Skip and Save**.
11. To check your changes:
    1. From the App Launcher, find and select the name that you entered for your page.
    2. On the page, hover over each of the objects that you configured, and make sure that each popover shows the fields that you selected.

## Populate Gantt Labels

Change the background color and the labels for individual service appointments on the Gantt, or automate labels for many records.

By default, service appointments on the Gantt show the appointment number and work type on the first line. The second line shows the territory, status, and duration. Each appointment's color reflects its status.

To populate labels for many records at once, create a flow or another type of automation:

- For service appointments, populate the **Display Label Detail** field.
- For resource absences, populate the **Display Label** field or change the color.
- For service resources, populate the **Display Label** or **Display Label Detail** field, or change the background color.

Dispatchers can view the information that your automation populates on the Gantt and in the popovers that open when they hover over the record.

To populate labels for an individual service appointment, edit the appointment record.

1. Open the service appointment record.
2. To change the color, edit **Display Color**, and enter the hex number of the color, such as #FF00AA.
3. To change the first line, edit **Display Label**, and enter the new label.
4. To change the second line, edit **Display Label Detail**, and enter the new label.
5. Save your changes.