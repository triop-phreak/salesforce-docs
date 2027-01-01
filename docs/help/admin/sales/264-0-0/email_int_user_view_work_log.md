---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1777bfcc05be76319ca9e0a1912060633cf56720f99db5ec6c10aacc7549acd
title: Guidelines for Logging Email from Outlook and Gmail to Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/email_int_user_view_work_log.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.email_int_user_view_work_log.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68b7b3ee64cd27253e7d1cc1c141893d6ba2315413c0d905ff9b9184b3e27773
description: Keep your opportunities moving and your teammates up to date with your latest communications. Log email messages to Salesforce people, contacts, leads, and other records.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Guidelines for Logging Email from Outlook and Gmail to Salesforce

Keep your opportunities moving and your teammates up to date with your latest communications. Log email messages to Salesforce people, contacts, leads, and other records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud, Service Cloud, and Lightning Platform in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Inbound Email

![Log an inbound email](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/email_integrations/rn_sales_productivity_email_logging_attachments-updated.png)

When suggested objects are found, Salesforce proposes which people and records to associate the email with. If you agree with the suggestions, click **Log Now**. To choose your own associations click **Pick Record** and select the records that you want to relate the email or event to in Salesforce. You can also log the email to one other record type, such as an account or opportunity.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note The integration shows up to 15 contacts or leads in the side panel. If there are more than 15 recipients in an email, not all the recipients are available in the list.

To log the email to other records that don’t show in the related records list, use Search.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_tip.png)

Tip To see the email logging options first when you select an email, turn on **Log Emails Faster**. Then, as you move through your email, the email logging options appear automatically and clicking **Log Email** isn't necessary.

Sorting options for recommendations vary depending on the object. For example, the contact and lead suggestions begin with any matched contacts or leads, and then recipients who didn’t match a record. For lists of suggested users, standard users are listed first, followed by contacts, leads, and other people records such as community users.

## Outbound Email

When composing an email, select **Log on Send** (1). When suggested objects are found, Salesforce proposes which people and records to associate the email with when it’s sent. To make changes, click **Pick Records** (2) and add or remove people and other records before sending the email.

![Log outbound emails](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/email_integrations/rn_sales_productivity_email_logging_outbound-updated.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note When using Log Email on Send in Outlook, the “Related to Salesforce” category isn’t automatically added to the email.

## Logging Email Attachments

Email attachments are added as files in Salesforce. Your Salesforce setup determines where you can find the attachments. When emails are logged as tasks, attachments are available in the Files section of the Salesforce Email page layout. When emails are logged as email messages, find the files in the Attachments section of the Salesforce email. If you’re not sure how emails are logged, check with your Salesforce admin.

The Log Email on Send page in the Outlook integration doesn’t have an option to include attachments like the log email page for reading email does. To log attachments automatically when using Log Email on Send, click the **Always save email attachments** setting in your My Email to Salesforce settings. If this option isn’t selected, attachments in emails sent using Log Email on Send aren’t automatically included with the logged email. To log email attachments manually from emails in your Sent folder, select the **Include Attachments** option.

## Logging Emails from Shared Folders (Outlook Only)

In Outlook, you can log email to Salesforce from a shared folder such as info@company.com. On the Salesforce record, the logged email event indicates it was logged from your Salesforce user, not from the shared folder.

## Logging Fields and Statuses

When you log an email from your inbox, it’s logged as Read. When you log an outbound email, it’s logged to the selected Salesforce records as Sent. Outbound emails include emails logged from the Sent folder, the Log Email on Send option, or from the Reminder to Log pane.

If an email contains multiple addresses, the first matching alphabetical contact is included as the name on the activity on the Salesforce record.

## Sharing Emails with Einstein Activity Capture

If you have a Share option instead of a Log Email option, you’re set up to use Einstein Activity Capture. Einstein Activity Capture automatically logs emails and events to related Salesforce records.

![images/app\_for\_outlook\_eac.png](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/email_integrations/app_for_outlook_eac.png)

If you’re part of an Einstein Activity Capture configuration that is set to automatically capture emails, you can’t manually log emails or events from the integration. However, you can click **Edit Related Records** to update the automatically created relationships between the email and Salesforce records from Outlook and Gmail.

![Edit a related record's association](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/email_integrations/email_integration_edit_related_record.png)

Your Activity Sharing settings determine whether emails and events are shared with other users or kept private. You can update your default sharing setting in your personal settings in Salesforce.

#### See Also

- [Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.einstein_sales_aac.htm&release=264.0.0&type=5 "Eliminate manual data entry and transform a list of engagements into action. Einstein Activity Capture syncs your Microsoft or Google account with Salesforce, linking email and calendar activities to the relevant contacts, leads, and opportunities. Einstein Activity Capture gives your team and AI agents the critical context needed to make their next move.")
- [Control How Your Captured Emails Are Shared](https://help.salesforce.com/s/articleView?id=sales.aac_share_with_everyone.htm&release=264.0.0&type=5 "Choose how to share email data that Einstein Activity Capture adds to the activity timeline of related Salesforce records. Share with all users, Chatter groups, or no one.")
- [How Salesforce Records Are Matched to Emails and Events](https://help.salesforce.com/s/articleView?id=sales.inbox_client_data_matching.htm&release=264.0.0&type=5 "Salesforce records are matched to emails and events in the Outlook and Gmail integrations using specific criteria.")
- [Considerations for Outlook Shared Folders in Outlook Integration](https://help.salesforce.com/s/articleView?id=sales.app_for_outlook_user_shared_mailbox.htm&release=264.0.0&type=5 "Sales reps can log emails and events to Salesforce from Outlook shared folders. For example, someone delegates access to their inbox or calendar to a teammate, or a group uses a shared email address such as info@company.com. Review the considerations about how the Outlook integration features work in shared folders.")