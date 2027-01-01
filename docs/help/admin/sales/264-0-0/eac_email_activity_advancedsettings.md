---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e40106a4a7b8f57c64b2144bbc879d4273b5d1e0211cc55ef2fdada27f32918
title: Header Only Email Capture with Sync Email as Salesforce Activity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/eac_email_activity_advancedsettings.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.eac_email_activity_advancedsettings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a99bfc2e9608c2f9c79fbe0901585cf787ac9aaf926752fa11fffdeb7c0f70a
description: When the header only setting is turned on, capture only the sender, recipients, date, and time an email is sent. The email subject and message body aren’t captured. Header only email capture offers more privacy but isn’t compatible with some Einstein generative AI features.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Header Only Email Capture with Sync Email as Salesforce Activity

When the header only setting is turned on, capture only the sender, recipients, date, and time an email is sent. The email subject and message body aren’t captured. Header only email capture offers more privacy but isn’t compatible with some Einstein generative AI features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note We’re reorganizing the Einstein Activity Capture documentation. We’re moving some information around, but we aren’t deleting anything.

When your Salesforce admin turns on Sync Email as Salesforce Activity, they select either header only or entire email as the email capture setting. This setting determines what email data is captured and synced to Salesforce: the sender, recipients, date, and time (header only capture) or the message subject and body in addition to the email header data. Relevant account, opportunity, and contact or lead records get associated with header only emails using only the sender and recipients information.

To override the default, update the Email Capture Setting from your personal settings. Updates to your settings apply only to emails captured after the change. Previously captured emails are unchanged.

![Email Capture Settings for Einstein Activity Capture.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/aac/eac-personal-email-capture-settings.png)

After emails sync, they’re shared according to your company’s [activity sharing rules](https://help.salesforce.com/s/articleView?id=platform.sharing_model_fields.htm&language=en_US).

For header-only emails, the activity timeline shows just the sender, recipients, date, and time of the message. Email insights are unavailable for header only emails.

![Activity timeline with header-only email highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/aac/activity_timeline_header_only.png)

If you change the email capture setting from header only to full email message in the configuration and then resync email data, previously captured header-only emails from the past 6 months are replaced with full email message data.

Emails sent by using the Salesforce Email Composer or that are manually logged from Outlook or Gmail are always captured as an entire email message, even if you opt for header-only capture.

#### See Also

- [Email Data Capture Configuration for Sync Email as Salesforce Activity](https://help.salesforce.com/s/articleView?id=sales.eac_email_activity_headeronly.htm&release=264.0.0&type=5 "When Sync Email as Salesforce Activity is enabled in Einstein Activity Capture, you can control the amount of email data captured: entire email message or header only. The header-only capture option gives you more privacy by letting you capture only the sender, recipients, and date and time the email was sent.")