---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eba3feb4d45372f2e86f34908e42eea832261bf942c3ccc86e0ac902048063ef
title: Considerations for Email Open Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/emailadmin_tracking_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.emailadmin_tracking_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57fa7357dbbae6c3737e549a18db82e55696842376b69b8fe6744b456a563968
description: Keep these considerations in mind when working with email tracking.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Email Open Tracking

Keep these considerations in mind when working with email tracking.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience, Salesforce Classic, and all Salesforce apps in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

In Lightning Experience, email tracking applies to all emails and list emails sent through Salesforce, Office 365, Gmail, Email Relay, and Einstein Activity Capture.

- If email tracking is enabled, emails sent before Winter ‘19 don’t show the correct tracking information in Lightning Experience. The activity timeline and the email record home show Not tracked for these emails. The correct tracking information is available in the HTML Status report.
- An email isn't tracked if any of these are true:
    - The recipient field has an email address only, and no related contact, lead, or person account.
    - The body of an email is blank.
    - The email is sent from Cases or from an email that uses Email-to-Case. If you create an email from a Case in Salesforce Classic by using the `EmailAuthor` action and send it to a Contact, the email is tracked.
    - A user configures their browser to not download embedded images.
- For full functionality of the HTML Status report, the user must have access to leads and contacts.
- Spam filters or mail gateway scans can cause inaccurate results for user email tracking. An email can seem opened, or a link can seem clicked, even though no recipient has opened the email or clicked a link.
- Pixel-based open tracking technology is inherently imprecise and doesn’t generate foolproof signals. There are false positives and false negatives.
- Emails sent by Einstein Activity Capture users don’t show up in the HTML Email Status report, but tracking info is shown in the activity timeline.
- List emails show tracking information in the HTML Email Status report only.
- In Salesforce Classic, email tracking applies to HTML-based emails and mass emails.
- Email tracking in Lightning Experience doesn't apply to emails sent from Cases or emails that use Email-to-Case.
- Lightning Experience organizations must turn on Enhanced Email.
- The Last Modified Date field on an email’s detail page doesn’t update when the email’s First Opened or Last Opened fields change.