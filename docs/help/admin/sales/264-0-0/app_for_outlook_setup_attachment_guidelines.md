---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3925f4201c62082ecad9cda45262ef427c27b6351b4458ca5c03dafab585422f
title: Guidelines for Logging Email Attachments in the Outlook Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/app_for_outlook_setup_attachment_guidelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.app_for_outlook_setup_attachment_guidelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38f245b59a0bae6c76169d0e2ceb0eed4132e7934cb26a2e20e7ca2b13b3f416
description: Make sure that you understand how the Outlook integration works with email attachments.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Guidelines for Logging Email Attachments in the Outlook Integration

Make sure that you understand how the Outlook integration works with email attachments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud, Service Cloud, and Lightning Platform in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## General

- In Lightning Experience, attachments are added as files to Salesforce.
    - To make attachments available in the Attachments section of a logged email, set up the Outlook integration to log emails as email messages.
    - To make attachments available in the Files section of the Salesforce Email page layout, set up the Outlook integration to log emails as tasks. To add the Files related list to your reps’ email page layout [customize the page layout in Object Manager](https://help.salesforce.com/s/articleView?id=experience.admin_files_related_list_setup.htm&type=5&language=en_US).

- To log attachments automatically when using the Outlook integration and Log Email on Send, make sure that your reps select the **Always save email attachments** option in their My Email to Salesforce settings. If this option isn’t selected, attachments in emails sent using Log Email on Send aren’t automatically included with the logged email. Alternatively, reps can log email attachments manually from emails in their Sent folder.
- To add an attachment to a Salesforce record, ask your reps to [add the attachment as a file](https://help.salesforce.com/s/articleView?id=experience.collab_files_attach_records.htm&type=5&language=en_US).

## Outlook Integration with Einstein Activity Capture

- To log attachments automatically, make sure that your reps send emails from Salesforce.
- To log attachments manually, make sure that Einstein Activity Capture is disabled. For more information about Einstein Activity Capture, see [Salesforce Help](https://help.salesforce.com/s/articleView?id=sales.sfo_vs_email_connect.htm&type=5&language=en_US).

## Email Attachment Size Limitations

- In Lightning Experience, the size limit for email attachments is 2 GB, with a per file attachment limit of 5 MB. For each matching record, attachments sent with the email are duplicated.
- In Salesforce Classic, the size limit for email attachments is 25 MB.
- If your reps have Einstein Activity Capture and send emails from Salesforce, they can include up to 50 email attachments per email.

#### See Also

- [Email Attachments](https://help.salesforce.com/s/articleView?id=sales.access_sharing_attachments.htm&release=264.0.0&type=5 "It’s important to understand how access and sharing work for merge fields, email templates, and attachments.")
- [Guidelines for Logging Email from Outlook and Gmail to Salesforce](https://help.salesforce.com/s/articleView?id=sales.email_int_user_view_work_log.htm&release=264.0.0&type=5 "Keep your opportunities moving and your teammates up to date with your latest communications. Log email messages to Salesforce people, contacts, leads, and other records.")
- [Using Emails Without Sync Email as Salesforce Activity in Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_guidelines.htm&release=264.0.0&type=5 "This information is relevant only to versions of Einstein Activity Capture set up before the Summer ’25 release and that haven't updated to Sync Email as Salesforce Activity. If you have a newer version of Einstein Activity Capture or have migrated email to sync as activity, this information doesn't apply to you.")
- [File Size and Sharing Limits](https://help.salesforce.com/s/articleView?id=experience.collab_files_size_limits.htm&type=5&language=en_US)