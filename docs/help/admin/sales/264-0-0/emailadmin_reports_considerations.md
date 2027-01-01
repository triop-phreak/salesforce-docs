---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac60c5e37746f54d16036e53509463d0000f83b8fd2e22b351d60db8b5db94f6
title: Considerations for Email Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/emailadmin_reports_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.emailadmin_reports_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54246ded34cb29c1772da6dba9d1586b7980fb731ad42a76f750f60582cd0168
description: Depending on your org’s email setup, use different techniques to report on email usage and effectiveness.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Email Reports

Depending on your org’s email setup, use different techniques to report on email usage and effectiveness.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Essentials, Professional, Enterprise, Performance, and Unlimited editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Emails sent through workflows aren’t reportable.

## Einstein Activity Capture

If your org is using Einstein Activity Capture, see [Activity Metrics](https://help.salesforce.com/articleView?id=aac_activity_metrics.htm&language=en_US) for how to get and use data on emails.

## Outlook and Gmail Integration

If your org is using an email integration, manually logged emails and events are reportable. If you have Sales Engagement enabled, you can also report on which email template, if any, was used with an email.

See [Outlook and Gmail Integration and Inbox Features](https://help.salesforce.com/articleView?id=email_int_features.htm&language=en_US) for more information about this feature.

## Outlook and Gmail Integration with Inbox

If your email integration includes the Inbox productivity features, your reporting can also include knowing when recipients open emails and when recipients click links in emails.

For example, you can create a field in a report that checks if the `FirstOpened` field is NULL or not. If it isn’t `NULL`, then that email has been opened. Using this information, you can determine if outgoing emails are successful or not.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note You can’t group by this field.

If your reps are manually logging incoming emails, and the report groups records by `Email ID`, then you can easily see how many emails are getting a response. Analyze these emails to see why they’re so effective, and replicate that across your org.

We recommend grouping by `Email ID`; otherwise, the grouping is by recipients.

The fields `Tracked` and `IsIncoming` are included by default.

See [Outlook and Gmail Integration and Inbox Features](https://help.salesforce.com/articleView?id=email_int_features.htm&language=en_US) for more information about what you can report on.

## Lightning Experience

When you’re composing emails in Salesforce Lightning Experience and Enhanced Email is enabled, you can report only on your outgoing emails.

See [Report on Email Messages](https://help.salesforce.com/articleView?id=emailadmin_reports.htm&language=en_US) for more information on setting up email reports.

These reports provide summary engagement information. To see information at the recipient level, use Engagement reports.

## Sales Engagement

Automatic Emails in Sales Engagement cadences aren’t reported in the Email Message report. Instead, use the list email activity report.

See [Report on Email Messages](https://help.salesforce.com/articleView?id=list_email_reports.htm&language=en_US) for more information on setting up list email reports.