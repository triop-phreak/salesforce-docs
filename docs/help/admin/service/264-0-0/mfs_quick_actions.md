---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74bebd4528c8dc7fa247f90b301dd9254d51026df15c7fba55594c9bf57b0b7d
title: Create Quick Actions for the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_quick_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_quick_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48aedccbfc2fcd71bf240904a272b3fc4b1c62bcdfb90464e0f73dc6c8a2bc38
description: Add quick actions to object page layouts so your mobile workforce can quickly create and edit records, send messages to contacts, and more.
products:
  - Field Service
release: "264"
---
# Create Quick Actions for the Field Service Mobile App

Add quick actions to object page layouts so your mobile workforce can quickly create and edit records, send messages to contacts, and more.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d108166e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108166e78 ">To create quick actions and add them to page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108166e78 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Users viewing records can call a quick action by tapping the action from the action launcher. Quick actions are assigned to record page layouts. For example, you can add a Create Opportunity action to the contact page layout to let users create an opportunity from any contact record in the app.

The app supports quick actions of the types **Create a Record**, **Update a Record**, and **Lightning Web Components**. Other action types aren’t supported.

As an example, let's create a work order quick action and add it to the work order overview screen. You can follow these steps for any Field Service object available in the app.

1. From the Object Manager in Setup, click **Work Orders**, then click **Buttons, Links, and Actions**.
2. Click **New Action**.
3. Configure an action to either create or edit a record, and save your changes.
4. From the Object Manager, click **Page Layouts** under Work Orders.
5. Click the work order page layout.
6. From the layout editor, select **Quick Actions**.
7. Drag your newly created action into the **Quick Actions in the Salesforce Lightning Publisher** section.
8. Save your changes. The action is visible in the app and on the full Salesforce site.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note When you modify a page layout, users must log out and log in to the Field Service mobile app to see the changes.

#### See Also

- [Quick Actions](https://help.salesforce.com/articleView?id=actions_overview.htm&language=en_US)