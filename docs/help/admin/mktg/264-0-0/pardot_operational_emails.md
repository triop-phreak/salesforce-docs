---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 486c908c68ea814f3edad6eaad8f07ebb4ab5cc07e8c5cf4d999a5adf0abfb2f
title: Sending Non-Marketing Emails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_operational_emails.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_operational_emails.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc05f91958021576e2dee4e95518320ec3172eb210f47cd7b9a65642be81d67a
description: Prospects with a mailability status of Operational Emails Only aren’t eligible to receive marketing emails from Account Engagement. However, if an admin enables operational email sending, these prospects can still receive emails that are considered critical, such as order confirmations or legal notifications. Operational emails can be sent as list emails and through Engagement Studio. They can’t be sent using automation rules.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Sending Non-Marketing Emails

Prospects with a mailability status of Operational Emails Only aren’t eligible to receive marketing emails from Account Engagement. However, if an admin enables operational email sending, these prospects can still receive emails that are considered critical, such as order confirmations or legal notifications. Operational emails can be sent as list emails and through Engagement Studio. They can’t be sent using automation rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

## What Counts as Marketing Email?

Here are some examples of operational emails versus marketing (or promotional) emails.

 
| Operational | Marketing |
| --- | --- |
| Critical system changes that require users to do something | Product update and improvement announcements |
| Shipping information and invoices | Webinar invites and reminders |
| Terms of service changes | Permission passes |
| Order confirmations | Holiday card emails |
| System status notices | Blog content updates |
| Legally required notifications | Surveys |
| Internal company emails | Event reminders |

- **[Enable Operational Email Sending](https://help.salesforce.com/s/articleView?id=mktg.pardot_operational_email_enable.htm&release=264.0.0&type=5)**  
    When you send critical notifications and other operational messages, you want to reach all your customers—not just people who have opted in to receive marketing email from you. Turn on operational email sending to bypass opt-in status for certain types of messages.
- **[Operational Emails in Engagement Studio Limitations](https://help.salesforce.com/s/articleView?id=mktg.mcae_operational_emails_engagement_studio.htm&release=264.0.0&type=5)**  
    Operational emails can be sent directly from Engagement Studio. Sending operational emails bypasses prospect opted-in status, so only non-marketing emails can be sent. You can filter your Engagement Studio screen to find programs with Operational Emails.