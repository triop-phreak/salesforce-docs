---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da3aa397fe9283a30b7752c2b55e6cc8078a46950ee3304247ee9a9b167891f4
title: Alert Applicants When Their Benefit Application Status Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_alert_benefit_applicants.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_alert_benefit_applicants.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 888bee48d93dab4724549485b4d1815226996a422f442872c9d23d790085de2c
description: Keep applicants informed of the progress of their benefit applications by using a flow to automatically send a desktop notification and an email to applicants when the status of their benefit application changes.
products:
  - Public Sector
release: "264"
---
# Alert Applicants When Their Benefit Application Status Changes

Keep applicants informed of the progress of their benefit applications by using a flow to automatically send a desktop notification and an email to applicants when the status of their benefit application changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53351e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53351e60 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53351e60 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53351e60 ">To trigger the Send Custom Notification action in flows that run in user context, REST
              API calls, and Apex callouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53351e60 ">Send Custom Notifications</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53351e60 ">To view notification types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53351e60 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53351e60 ">To create and edit notification types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53351e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Create a flow that sends a desktop notification and an email to the primary applicant who submitted the benefit application and created the individual application record.

1. Create a custom notification type to alert applicants to a change in their application status.
    1. From Setup, in the Quick Find box, enter Notification Builder, and then select **Custom Notifications**.
    2. Click **New**.
    3. Enter a custom notification name, such as Benefit Application Status Update, and then press Tab to populate the API name.
    4. For Supported Channels, select **Desktop**.
    5. Save your changes.
2. Create a record-triggered flow.
    1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    2. Click **New Flow**.
    3. Select **Start From Scratch** and then click **Next**.
    4. Select **Record-Triggered Flow**, and then click **Create**.
3. Configure the Start element.
    1. For Object, select **Individual Application**.
    2. Under Configure Trigger, for Trigger the Flow When, select **A record is updated**.
    3. Under Set Entry Conditions, for Condition Requirements, select **All Conditions Are Met (AND)**.
    4. For Field, select **RecordTypeID**. For Operator, select **Equals**. For Value, enter the ID of the record type on the Individual Application object. For example, enter the Benefit Assistance record type ID.
        
        For information on how to find the ID of a record type, see [Find the ID of a record type](https://help.salesforce.com/s/articleView?id=000384487&type=1&language=en_US).
    5. Click **Add Condition**.
    6. For Field, select **Status**. For Operator, select **Is Changed**. For Value, select **$GlobalConstant.True**.
4. Create variables to store the applicant’s user ID and email ID.
    1. Click ![Toggle Toolbox](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/flow_builder_toggle_left_panel_icon.png), and then click **New Resource**.
    2. For Resource Type, select **Variable**.
    3. For API Name, enter applicant\_user\_id.
    4. (Optional) Enter a description.
    5. For Data Type, select **Text**.
    6. Select **Allow multiple values (collection)**, and then click **Done**.
    7. Repeat the steps to create another variable whose API name is applicant\_email\_id and whose data type is **Text**.
5. Create a text template for the notification title and the email subject, and create another text template for the notification and email body.
    1. Click ![Toggle toolbox](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/flow_builder_toggle_left_panel_icon.png), and then click **New Resource**.
    2. For Resource Type, select **Text Template**.
    3. For API Name, enter notif\_title\_email\_subject.
    4. (Optional) Enter a description.
    5. For Body, enter Application status change.
    6. Click **Done**.
    7. Repeat the steps to create another text template whose API name is notif\_email\_body. For Body, select **View as Plain Text**, and then enter Your application {!$Record.Name} is {!$Record.Status}.
        
        The notif\_email\_body text template uses the Record.Name and Record.Status resources to get the application ID and the application status from the individual application record.
    8. Close the toolbox.
6. Store the applicant’s user ID and email ID in the variables.
    1. In the canvas, click ![plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/flow_builder_new_plus_sign_icon.png).
    2. Search for and select the **Assignment** element to add to the canvas.
    3. For Label, enter Get Applicant User ID and Email, and then press Tab to populate the API name.
    4. (Optional) Enter a description.
    5. For Variable, select **applicant\_user\_id**. For Operator, select **Add**. For Value, select **Record** | **Created By ID** | **User ID**.
    6. Click **Add Assignment**.
    7. For Variable, select **applicant\_email\_id**. For Operator, select **Add**. For Value, select **Record** | **Created By ID** | **Email**.
7. Use the ID for your custom notification type record to send the notification.
    1. Add the **Get Records** element to the canvas after the Assignment element.
    2. For Label, enter Get Custom Notification Type, and then press Tab to populate the API name.
    3. (Optional) Enter a description.
    4. Under Get Records of This Object, for Object, search for and select **Custom Notification Type**.
    5. Under Filter Custom Notification Type Records, for Condition Requirements, select **All Conditions Are Met (AND)**.
    6. For Field, select **DeveloperName**. For Operator, select **Equals**. For Value, enter Benefit\_Application\_Status\_Update.
8. Create an action to send the notification to the applicant.
    1. Add the **Action** element to the canvas after the Get Records element..
    2. For Category, select **Notifications**.
    3. For Action, search for and select **Send Custom Notification**.
    4. For Label, enter Send Application Status Change Notification, and then press Tab to populate the API name.
    5. (Optional) Enter a description.
    6. Under Set Input Values for the Selected Action, for Custom Notification Type ID, select **Custom Notification Type from Get\_Custom\_Notification\_Type** | **Custom Notification Type Id**.
    7. For Notification Body, select **notif\_email\_body**.
    8. For Notification Title, select **notif\_title\_email\_subject**.
    9. For Recipient IDs, select **applicant\_user\_id**.
    10. Turn on Target ID, and then select **Triggering Individual Application** | **Individual Application ID**.
    11. Click **Done**.
9. Create an action to send the email to the applicant.
    1. Add the **Action** element to the canvas after the notification action.
    2. For Category, select **Email**.
    3. For Action, select **Send Email**.
    4. For Label, enter Send Application Status Change Email, and then press Tab to populate the API name.
    5. (Optional) Enter a description.
    6. Turn on Body, and then select **notif\_email\_body**.
    7. Turn on Recipient Address Collection, and then select **applicant\_email\_id**.
    8. Turn on Subject, and then select **notif\_title\_email\_subject**.
10. Save and activate the flow.