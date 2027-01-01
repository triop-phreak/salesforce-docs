---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31ef1e9093f120de4be961f2512fb7ba66d1a12ba4aee35736e5128aae541c10
title: Configure the Appointment Reminder Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_marketing_journeys_appointment_reminder_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_marketing_journeys_appointment_reminder_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b715a2b3a7fbbbc8787f39b27c18fbc17b9902e39c5f94a3819e74452c328832
description: To connect the appointment reminder flow to your Experience Cloud site and set delivery timing, update the Send Appointment Reminders flow.
products:
  - Health
release: "264"
---
# Configure the Appointment Reminder Flow

To connect the appointment reminder flow to your Experience Cloud site and set delivery timing, update the Send Appointment Reminders flow.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d178602e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178602e79 ">To edit flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178602e79 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. From Setup, find and select **Flows**, and open **Send Appointment Reminders**.
2. Locate the flow variable **ExperienceCloudSiteUrl**, and set the value to the domain plus prefix you copied from the site.
3. Adjust the reminder timing to match your org's preference.
    
    The default timing values: email reminders 7 days before the appointment and SMS reminders 2 days before
4. Adjust the secure link expiration.
    
    The default 12-hour window is set through a formula field in the email template. Update the formula to change the window.
5. Save and activate the flow.