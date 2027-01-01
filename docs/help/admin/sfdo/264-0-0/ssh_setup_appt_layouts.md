---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20a39da0b2462f48480d208bf43f52ea07150e3affa85f75709a1fb84a5d18b5
title: Set Up Appointment Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_appt_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f021e78cbff478a296c725aa73e635338fa8ba1dbb892b3a3966dcd17bf61e48
description: Complete these tasks to make it easier for support staff to create appointments and see the data they need on Appointment records.
products:
  - Nonprofit
  - Education
release: "264"
---
# Set Up Appointment Layouts

Complete these tasks to make it easier for support staff to create appointments and see the data they need on Appointment records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note Requires a Customer Community Plus or Customer Community Plus Login license, such as through Experience Cloud for Learner Success.

- **[Create a Global Action for Creating Appointments](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_layouts.htm&release=264.0.0&type=5)**  
    Enable support staff to create appointments from the global actions menu on any page in Student Success Hub. Edit the global publisher layout to add the Create Appointment button.
- **[Create Custom Quick Actions for Appointments](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_layouts.htm&release=264.0.0&type=5)**  
    Add custom quick actions to the page layout you're using for Appointment records so that support staff can easily take action on their appointments. You can create actions that invoke apptActionsQuickAction or apptCancel, which are Lightning components included with Student Success Hub.
- **[Create a Support Event Page Layout](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_layouts.htm&release=264.0.0&type=5)**  
    Your support staff might navigate to an Appointment record from their Calendars, which opens the Event record detail page. Student Success Hub installs a page layout for these records, called Support Event Layout, that you can use as is or customize. It even assigns the layout to the support staff and System Administrator profiles.
- **[Create a Support Time Page Layout](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_layouts.htm&release=264.0.0&type=5)**  
    Support Time is such a central part of your support staff workflow that we recommend using a dedicated page layout for it, separate from other Event record types. A dedicated layout can surface the data most relevant to support availability and optimize navigation for support staff creating one-off availability. Student Success Hub installs a page layout for these records, called Support Time Layout, that you can use as is or customize. It even assigns the layout to the support staff and System Administrator profiles.

## Create a Global Action for Creating Appointments

Enable support staff to create appointments from the global actions menu on any page in Student Success Hub. Edit the global publisher layout to add the Create Appointment button.

1. From Setup, click **Publisher Layouts**.
2. Click **Edit** next to Global Layout.
3. In the palette, click **Mobile & Lightning Actions**.
4. In the Salesforce Mobile and Lightning Experience Actions section, click the wrench icon.
5. Drag the **Create Appointment** button to this section.
6. Save your layout changes.
7. In the Student Success Hub app, click the global actions menu in the header and verify that Create Appointment is available.
    
    ![The Global Actions menu in the Student Success Hub app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_appt_action_global.png)

## Create Custom Quick Actions for Appointments

Add custom quick actions to the page layout you're using for Appointment records so that support staff can easily take action on their appointments. You can create actions that invoke apptActionsQuickAction or apptCancel, which are Lightning components included with Student Success Hub.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note Only appointment attendees can use the quick actions to cancel appointments. Non-attendees such as system administrators must open the Appointment record and change the support staff member attendee's Status to Cancelled.

1. From Setup, in Object Manager, click **Appointment**.
2. Go to the Buttons, Links, and Actions page, then click **New Action**.
    
    Now, configure the action.
3. For Action Type, select **Lightning Component**.
4. For Lightning Component, select **apptActionsQuickAction** or **apptCancel**. The apptActionsQuickAction component displays a window that lets support staff edit or cancel the appointment. The apptCancel component just cancels an appointment.
5. Give the action a label to use on the button. For example, Appointment Actions or Cancel Appointment.
6. Give the action a name, which is visible to admins only. For example, Appointment\_Actions or Cancel\_Appointment.
7. Edit the other fields as needed or accept the defaults.
8. Save your changes.

## Create a Support Event Page Layout

Your support staff might navigate to an Appointment record from their Calendars, which opens the Event record detail page. Student Success Hub installs a page layout for these records, called Support Event Layout, that you can use as is or customize. It even assigns the layout to the support staff and System Administrator profiles.

We recommend keeping the fields on the support Event page layout to a minimum and setting any visible fields as read only in field properties. For example, we recommend making sure that the Description field is read only. Limit interactions on the Event records associated with Appointment records to discourage support staff from editing the Event records directly.

1. From Setup, in Object Manager, click **Event**.
2. Click **Page Layouts** and select **Support Event Layout**. To create a layout manually, click **New** and base the layout on the Event Layout.
3. Review the fields on the page to make sure that only the necessary fields are included. Also consider making them read only.
4. Save your changes.
    
    Now, assign the support Event page layout to the Support Event record type. Remember that Student Success Hub assigns the Support Event Layout for you.
5. On the Page Layouts page, click **Page Layout Assignment**.
6. Click **Edit Assignment**.
7. Click the Page Layout To Use menu and select your support Event layout. Then, click the System Administrator and support staff profiles (Cmd-click or Ctrl-click to select multiple).
8. Save your assignments.

## Create a Support Time Page Layout

Support Time is such a central part of your support staff workflow that we recommend using a dedicated page layout for it, separate from other Event record types. A dedicated layout can surface the data most relevant to support availability and optimize navigation for support staff creating one-off availability. Student Success Hub installs a page layout for these records, called Support Time Layout, that you can use as is or customize. It even assigns the layout to the support staff and System Administrator profiles.

1. From Setup, in Object Manager, click **Event**.
2. Click **Page Layouts** and select **Support Time Layout**. To create a layout manually, click **New** and base the layout on the Event Layout.
3. Review the fields on the page and remove unnecessary ones.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_tip.png)
    
    Tip You can move the Name and Related To fields to a section called Not Needed, since you don't want support staff filling these fields out for general availability.
4. Save your changes.
    
    Now, assign the support Event page layout to the Support Time record type. Remember that Student Success Hub assigns the Support Time Layout for you.
5. On the Page Layouts page, click **Page Layout Assignment**.
6. Click **Edit Assignment**.
7. Click the Page Layout To Use menu and select your support time layout. Then, click the System Administrator and support staff profiles (Cmd-click or Ctrl-click to select multiple).
8. Save your assignments.