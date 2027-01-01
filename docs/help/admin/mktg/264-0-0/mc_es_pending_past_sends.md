---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3fe8cb467cc180ca3e2a069be822120afaabbaae1339d26e37fbc3688a658a3
title: Pending Sends and Past Sends
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_pending_past_sends.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_pending_past_sends.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 668a2004d05c29f6b169e95d858f694a873ecea340ecc854e0fb91f57b81d16d
description: Use Pending Sends in Email Studio to view scheduled and in-progress email sends. Use Past Sends to view email send history.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Pending Sends and Past Sends

Use Pending Sends in Email Studio to view scheduled and in-progress email sends. Use Past Sends to view email send history.

Contact your relationship manager for information on enabling these features.

## Pending Sends

Use Pending Sends to view your scheduled and in-progress sends and to cancel sends that haven't completed sending. The status column displays the status for each scheduled or in-progress send.

If you cancel an in-progress send, the application shows you the number of subscribers sent to. If you would like to send to the remaining subscribers, create an exclusion list of subscribers already sent to. The exclusion list can be used in a send to exclude subscribers who have already received the email.

If you need to change an email in a scheduled send, cancel the send. A scheduled send is a snapshot of the email at the time of scheduling. If you delete an email that is scheduled to send, the send still goes out on schedule. To see all pending sends, including scheduled sends to a delete email, click **Pending Sends** without selecting an email. However, you can select a specific email by clicking **Pending Sends** to view the scheduled and in-progress sends for that email.

## Past Sends

Use past sends to view your send job history. Select an email then click **Past Sends**.

## Content Builder Email Sends

For Content Builder emails, use the Pending tab on the Email Overview Sends section. From there, you can cancel the send.

- **[Update a Job Link](https://help.salesforce.com/s/articleView?id=mktg.mc_es_update_job_link_past_sends.htm&release=264.0.0&type=5)**  
    Update Job Links allows you to edit links in completed or canceled sends in Email Studio Past Sends.
- **[Pause and Resume a Send in Tracking](https://help.salesforce.com/s/articleView?id=mktg.mc_es_pause_resume_send_in_tracking.htm&release=264.0.0&type=5)**  
    Pause a Content Builder email send in Email Studio Tracking to stop the system from processing and sending any further email messages.

#### See Also

- [Marketing Cloud Sends to Campaigns or Reports](https://help.salesforce.com/s/articleView?id=mktg.mc_co_marketing_cloud_sends_to_campaigns_or_reports.htm&language=en_US)