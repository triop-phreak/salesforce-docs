---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76050cbf98728845cbef323960f80f09cd1ce6e63f8b309590e97dc7672b3a7f
title: Configure Your Experience Cloud Site for Waitlist Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_waitlist_management_configure_experience_site_for_waitlist_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_waitlist_management_configure_experience_site_for_waitlist_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1fbbe20095c7fd15f840a7aaf014588364122cf78e2034cda21dc9d0ebd66f44
description: "Configure the Patient Waitlist: Book Waitlist Appointment flow for patients to accept or decline their waitlist appointment invitations. Set up a page for the flow on your Experience Cloud site."
products:
  - Health
release: "264"
---
# Configure Your Experience Cloud Site for Waitlist Appointments

Configure the Patient Waitlist: Book Waitlist Appointment flow for patients to accept or decline their waitlist appointment invitations. Set up a page for the flow on your Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d131521e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131521e66 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131521e66 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131521e66 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131521e66 ">
              <p>Be a member of the site AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the site AND View Setup and Configuration AND be an experience admin,
                publisher, or builder in that site</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131521e66 ">To publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131521e66 ">
              <p>Be a member of the site AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the site AND an experience admin or publisher in that site</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131521e66 ">To use self-service appointment scheduling:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131521e66 ">
              <p>OmniStudio in Lightning Experience Patient</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Appointment Scheduling on Health Cloud </p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Waitlist Management sends an email to a patient when an appointment is canceled. Each licensed Salesforce org can send single emails to a maximum of 5,000 external email addresses per day based on Greenwich Mean Time (GMT). To learn more, see [Overview of Salesforce Email Limit Types](https://help.salesforce.com/s/articleView?id=000386730&type=1&language=en_US) and [Increase the Daily Single Email Message limit for your organization](https://help.salesforce.com/s/articleView?id=000386765&type=1&language=en_US).

1. Configure the Patient Waitlist: Book Waitlist Appointment flow.
    
    1. From Setup, in the Quick Find box, find and select **Flows**.
    2. Click **New Flow**.
    3. Find and select the **Patient Waitlist: Book Waitlist Appointment** template.
    4. From the Toolbox, open the invitationExpiryInHours input variable.
    5. In Default Value, enter the number of hours before the invitation expires, and then click **Done**.
    6. Save the flow, enter a Flow API Name, and then activate the flow.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note If you’re using the default WaitlistAppointmentInvitation email template in the Start Waitlist Management flow to send emails to patients, and you change the default value of theinvitationExpiryInHours input variable, make sure to change the text of the email template to match your updated default value. You can access the template from the Classic Email Templates page in Setup.
2. From Setup, search for and select **All Sites**.
3. Click **Builder** next to your self-scheduling site.
4. In Experience Builder, open the Pages dropdown and click **New Page**.
5. In the New Page window, select **Standard Page**.
6. Click **New Blank Page**, select a layout such as Flexible Layout, and then click **Next**.
7. Enter a name for the page. For example, enter Waitlist Appointments.
8. The URL populates automatically but you can change it if necessary.
9. Enter a unique API Name or leave this field blank to automatically generate the API name.
10. Click **Create**.
11. From the Components menu, drag the Flow component onto the page.
12. From the Flow properties, select the flow that you created from the Patient Waitlist: Book Waitlist Appointment flow template.
13. In invitationExpiryInHours, set the number of hours that elapse before the invitation expires.
14. In invitationIdentifier, enter the invitation key variable: !invitationIdentifier
15. Add your new page to the site’s navigation menu,
    1. From Settings, select **Navigation** and edit your site’s existing navigation menu.
    2. In the Menu Editor, add a new menu item.
    3. Enter a name for the menu item. For example, Waitlist Appointments.
    4. For Type, select **Site Page**.
    5. Select the page and save the menu. Make sure you don’t select the Publicly Available option.
    6. Click **Publish** to publish your changes.