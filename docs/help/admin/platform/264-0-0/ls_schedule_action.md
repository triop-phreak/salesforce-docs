---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa37d24b588775843c0cb5f74a7e4ce601aebaf019acea972afa41d51f26694f
title: Set Up the Outbound New Appointment Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_schedule_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_schedule_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af32784c31f2434274ac749c35bd6286cb7ab74c4a939d0882efee7a0598a199
description: To give your users access to the provided Outbound New Appointment flow, add the Schedule Appointment action to lead, account, person account, and opportunity page layouts.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Set Up the Outbound New Appointment Flow

To give your users access to the provided Outbound New Appointment flow, add the Schedule Appointment action to lead, account, person account, and opportunity page layouts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

To use the Schedule Appointment action, a user needs the Run Flows permission.

1. In Setup, click **Object Manager**, and select **Account**, **Person Account**, **Lead**, or **Opportunity**.
2. Select **Page Layouts** and select the page layout that you want to add the Schedule Appointment action to.
3. Select **Mobile & Lightning Actions** in the palette.
    
    If you see a link to **override the predefined actions** in the Salesforce Mobile and Lightning Experience Actions section of the layout editor, click the link.
4. Drag the **Schedule Appointment** action to the top of the Salesforce Mobile and Lightning Experience Actions section.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note By default, the Schedule Appointment action exposes the provided Outbound New Appointment flow to users. If you want to distribute a customized version of Outbound New Appointment flow, create an action that uses the customized flow.
5. Save your changes.
6. Repeat these steps for each page layout.

Users can now click the **Schedule Appointment** button or the link in the dropdown list on account, person account, lead, or opportunity record pages to schedule appointments.

#### See Also

- [Assign Permissions to Schedule Appointments](https://help.salesforce.com/s/articleView?id=platform.ls_admin_config_ls_users.htm&release=264.0.0&type=5 "Assign users the appropriate user permissions and object access to schedule appointments using the Salesforce Scheduler flows.")
- [Set Up a Custom Outbound Flow (Optional)](https://help.salesforce.com/s/articleView?id=platform.ls_create_custom_action.htm&release=264.0.0&type=5 "To give your users access to a customized version of the Outbound New Appointment flow or Outbound Modify Appointment standard flow template, create an action and add it to the relevant page layout.")
- [Schedule an Outbound Appointment in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_create_appointments_ls.htm&release=264.0.0&type=5 "A regular appointment represents a meeting—in person, or by phone or video—with a customer and an assigned resource or resources. A group appointment represents a meeting where you can add multiple person account, lead, or contact records as attendees.")