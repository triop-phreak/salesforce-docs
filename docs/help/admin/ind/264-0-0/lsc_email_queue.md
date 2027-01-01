---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed28b24a99f9e594aa88db7822fd23ef044b3fab5709303f1e9d1d4836139d6e
title: Monitor and Manage the Email Queue
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_email_queue.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_email_queue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80858ad7415a55014509c3968d2060f70154e58b703522d8c56b42b4c92b581e
description: Get an administrative view into the flow of emails. Monitor and manage emails that were sent recently or are awaiting delivery.
products:
  - Life Sciences
release: "264"
---
# Monitor and Manage the Email Queue

Get an administrative view into the flow of emails. Monitor and manage emails that were sent recently or are awaiting delivery.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d181991e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d181991e66 ">To monitor the email queue:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d181991e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Use the email queue to monitor email transactions. For example, you can monitor failed email attempts and troubleshoot by adjusting the batch size or editing attachments that exceed file size limits directly from the email queue. You can also see notifications when your org has exceeded or is close to exceeding the daily email limit.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The email queue shows emails that wait for the Send Email job to process them. Invitation emails for remote engagement sessions send immediately and don't appear in the queue.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Email**, and then select **Email Queue**.
3. Sort or filter to find the emails you want to see in the queue.
4. Review details for each email in the queue, such as the sender, the recipient, email addresses in the CC and BCC lists, job failures, and job status. Emails can have these statuses.
    
     
    | Status | Description |
    | --- | --- |
    | Preparing | The email is saved but not sent. |
    | New | The email is scheduled to be sent. |
    | Retry | The email failed to send, but there are still retries left to send the email again automatically. This is an intermediate status before the transaction is processed or fails. |
    | Success | The email sent successfully. |
    | Failed | The email failed to send. |
    | Canceled | The email was canceled and won't be sent. |
5. You can work with emails in the queue in these ways.
    - Download the email’s body content.
    - Open and download email attachments.
    - Edit the email job record and update the template, attachments, recipients, CC and BCC addresses, consent, related presentation, tracking and status information, and so on.
    - Send emails immediately or retry sending them by adding them to the next scheduled job queue.
    - Cancel emails that haven’t been sent.