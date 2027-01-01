---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 902fd32bda7a2599667129441926127209535ceedb9dc48f9e6ccfcc4a0bd243
title: Set Up an Email Appointment Link for Authenticated Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_virtual_care_link_authenticated.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_virtual_care_link_authenticated.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 309718017fe58788c02abf8f61879de3202a7c47886a87634602da910ec82bda
description: Let your patients know with an automated email that their appointment is confirmed. Provide a convenient button in the email to access your Experience Cloud site.
products:
  - Health
release: "264"
---
# Set Up an Email Appointment Link for Authenticated Users

Let your patients know with an automated email that their appointment is confirmed. Provide a convenient button in the email to access your Experience Cloud site.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103994e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103994e66 ">To administer Video Calls:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103994e66 ">Health Cloud Video Calls permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103994e66 ">To provide user access to Video Calls on an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103994e66 ">Health Cloud Video Calls for Experience Cloud permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103994e66 ">To enable email tracking:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103994e66 ">Customize Application administrative permission in the user's profile</td>

          </tr>
        </tbody>
      </table>

1. Edit the button in the email template so the link connects to your Experience site login page.
    1. From Setup, in the Quick Find box, enter Email Templates, then select **Classic Email Templates**.
    2. Click the **Scheduled Video Call Details for Authenticated Users** email template.
    3. Click **Edit HTML Version**.
    4. At the end of the html, look for `class="button"href=[PORTAL_URL]"`. Replace the `[PORTAL_URL]` with the URL of your Experience site login page.
    5. Save your changes.
2. Create an email alert for the appointment confirmation.
    1. From Setup, in the Quick Find box, enter Email Alerts, then select **Email Alerts**.
    2. Click **New Email Alert**.
    3. Add a Description.
    4. Add a Unique Name.
    5. Select the **Service Appointment** object.
    6. Select the Scheduled Video Call Details for Authenticated Users email template you edited.
    7. For Recipient Type, choose Service Appointment Owner and Record Created as Selected Recipients.
    8. For From Email Address, choose Current User’s Email Address.
        
        Alternatively, set up a do-not-reply email address for this alert.
    9. Save your changes.
3. Create a record-triggered flow to automatically send an appointment confirmation email when the appointment is booked.
    1. From Setup, in the Quick Find box, enter flows, and then select **Flows** under Process Automation.
    2. Click **New Flow**, and then click **Start From Scratch**.
    3. Select **Record-Triggered Flow**, then click **Create**.
    4. Select **Service Appointment** as the object.
    5. Choose to trigger a flow when **A record is created or updated**.
    6. For Condition Requirements, select **All conditions are met (and)**.
    7. Add a Condition with the values SchedStartTime for Field, Is Null for Operator, and $GlobalConstant.False for Value.
    8. Add another condition with the values ContactID for Field, Is Null for Operator, and $GlobalConstant.False for Value.
    9. For When to Run the Flow for Updated Records select Only when a record is updated to meet the condition requirements.
    10. Optimize the Flow for **Actions and Related Records**.
    11. Add the element **Send Email Alert**.
    12. In the Action box, enter the name of the email alert. For example, enter Appointment Confirmation.
    13. Add a unique label.
    14. Add an API Name.
    15. For Select Input Variables, choose {$Record.ID}.
    16. Save and activate the flow.
4. To add a scheduled path and send an appointment reminder, create a version of the appointment confirmation flow. These steps create a flow that sends an email one day before the scheduled appointment.
    1. From Setup, in the Quick Find box, enter flows, and then select **Flows**.
    2. Click the label of the flow that you built for appointment confirmation.
    3. Click **Save As**.
    4. Click the **A New Flow** tab.
    5. Add a unique name for Flow Label.
    6. Use the default Flow API Name.
    7. Save your work.
    8. Click the Start button to expand. Then click **Add Scheduled Paths**.
    9. Enter a name for Path Label. We suggest One Day Prior To Start.
    10. Use the default API Name.
    11. For Time Source, select **ServiceAppointment:ScheduledStart**.
    12. For Offset Number, select 1.
    13. For Offset Option, select Days Before.
    14. In Advanced Options for Batch Size, enter 200.
    15. Save and activate your flow.
5. Enable email tracking.
    
    The appointment confirmation email will include personal health information about the patient. Tracking these emails is suggested to ensure they are received by the intended recipient.

#### See Also

- [_Salesforce Help_: Email Alert Actions](https://help.salesforce.com/s/articleView?id=platform.customize_wfalerts.htm&type=5&language=en_US)
- [_Salesforce Help_: Enable Email Tracking](https://help.salesforce.com/s/articleView?id=sales.email_enable_email_tracking.htm&type=5&language=en_US)