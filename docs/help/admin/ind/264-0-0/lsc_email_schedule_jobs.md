---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bedddd87dffcd356efd9ee7cfa37056dfe449c9e0e8e93f21ec186eca6cba66
title: Schedule Email Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_email_schedule_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_email_schedule_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de8488d72067534f8a8eb704a8fa55d2eeed296dc00086e4a19404d196600e55
description: Email jobs enable efficient and timely large-scale communication with healthcare professionals (HCPs) and healthcare organizations (HCOs). Schedule jobs to send emails at specific times or intervals. Track email status and collect engagement metrics for sent emails.
products:
  - Life Sciences
release: "264"
---
# Schedule Email Jobs

Email jobs enable efficient and timely large-scale communication with healthcare professionals (HCPs) and healthcare organizations (HCOs). Schedule jobs to send emails at specific times or intervals. Track email status and collect engagement metrics for sent emails.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d214413e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d214413e66 ">To schedule email jobs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d214413e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

You can use two types of email jobs.

- Send Email jobs process and send emails in the queue at a determined time and cadence. When users send an email, it enters the queue and waits for the next scheduled Send Email job. Invitation emails for remote engagement sessions bypass the queue and send immediately.
- Track Email Status jobs track email metrics and update values on related Life Science Email records such as:
    - The date and time when the email was sent
    - The first and last time when the email was opened
    - The response status for email invitations
    - Whether the email bounced, and the bounce date and reason
    - The date and time when the email's status information was last updated

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Life Sciences Customer Engagement sends emails only to contact point emails, but the Track Email Status job tracks emails sent to the email address on the account record. To track email status, make sure that users select a contact point email that matches the account email address.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Email**, and then select **Email Jobs**.
3. To schedule an email job, click **Schedule**.
    
    For each email job type, there are three slots so that you can customize the cadence.
4. Select whether to run the job one time or on a regular schedule, and then select the schedule.
    
    You can change the schedule later.
5. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_example.png)

Example To send emails in the queue every 20 minutes, schedule all three time slots for the Send Email job. For each slot, select the hourly frequency. For the first slot, select an offset of 00 minutes. For the next slot, select an offset of 20 minutes. For the final slot, select an offset of 40 minutes.