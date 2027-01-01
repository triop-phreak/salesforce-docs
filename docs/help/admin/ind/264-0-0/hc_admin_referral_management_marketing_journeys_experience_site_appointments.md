---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2e65028421d58afb15e09c7166cfbb41e231845bcb2901b24cf9e65ea42b62c
title: Set Up the Experience Cloud Site for Appointment Reminders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_marketing_journeys_experience_site_appointments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_marketing_journeys_experience_site_appointments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63790e7f2a424ea6fb6d693f9e5bf88780aa94cd5cc9130e675a5e604710b4f0
description: To host the secure confirmation page that patients open from their reminder message, set up an Experience Cloud site with the Confirm Patient Appointment screen flow.
products:
  - Health
release: "264"
---
# Set Up the Experience Cloud Site for Appointment Reminders

To host the secure confirmation page that patients open from their reminder message, set up an Experience Cloud site with the Confirm Patient Appointment screen flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: Lightning Experience</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions
              with the Agentforce for Health and Marketing Cloud add-on licenses.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d144258e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144258e79 ">To create and manage Experience Cloud sites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d144258e79 ">Create and Set Up Experience Cloud Sites</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144258e79 ">To edit the screen flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d144258e79 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. [Create Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&language=en_US) with the **Build Your Own (LWR)** template.
    
    Use these values:
    
     
    | Field | Value |
    | --- | --- |
    | Name | AppointmentManagement |
    | URL | A URL prefix of your choosing |
2. Grant unauthenticated guest users access to the Confirm Patient Appointment flow.
    1. In the experience site workspace, select **Builder** > **Settings** > **General**, and turn on **Public Access**.
    2. Under the Guest User Profile, open your site profile (for example, AppointmentManagement Profile), edit **Enabled Flow Access**, and then select Confirm Patient Appointment.
    3. Save your work.
3. Configure the Confirm Patient Appointment screen flow.
    1. From Setup, go to **Flows** and open Confirm Patient Appointment.
    2. In the Flow Builder, select **Settings**, and then select Advanced Settings.
    3. For How to Run the Flow, select **System Context Without Sharing — Access All Data**.
    4. Save and activate the flow.
    5. From the Sharing menu, select **Edit Access**.
    6. Select **Override default behavior and restrict access to enabled profiles or permission sets**, and then save your work.
4. Create the Appointment Reminder page.
    1. In the experience site builder, select Home, and then select **New Page**.
    2. Select **Standard Page**, and then **New Blank Page**.
    3. Set Page Name to Appointment Reminder.
    4. Keep the auto-generated URL exactly of **appointment-reminder** because the supporting flow depends on this value. Set the API name to **AppointmentReminder**, and select Create.
5. Add the Flow component to the page.
    1. From the menu, open Components, and then drag the Flow component onto the canvas.
    2. Configure the Flow element.
        
        Use these exact values.
        
         
        | Field | Value |
        | --- | --- |
        | Flow | Confirm Patient Appointment |
        | Channel | `{!channel}` |
        | ServiceAppointmentId | `{!serviceAppointmentId}` |
    3. Select **Publish**.
6. Activate the site.
    1. Open **Workspace** > **Administration** > **Preferences**, and select **Allow guest users to access public APIs**.
    2. Return to Settings, and then activate your site.
7. Get the site domain.
    1. From Setup, open **User Interface** > **Sites**, and select the AppointmentManagement site.
    2. If prompted, register the site, and complete the registration to generate the URL.
    3. Find the domain in the Custom URLs section and then copy the domain and append your URL prefix. You'll use this value when you [Configure the Appointment Reminder Flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_marketing_journeys_appointment_reminder_flow.htm&release=264.0.0&type=5 "To connect the appointment reminder flow to your Experience Cloud site and set delivery timing, update the Send Appointment Reminders flow.").
        
        If your URL is "`https://appointment-reminder.mycompany.my.site.com/prefix`" , the appended URL is "`https://mycompany.my.site.com/prefix`". The path `/appointment-reminder` is already configured in the flow.

#### See Also

- [Let Guest Users Access Flows](https://help.salesforce.com/s/articleView?id=sf.rss_flow_guestuser.htm&language=en_US)