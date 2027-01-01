---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0f9d37e11281844f80bea5bd568cf1d8c72e51a292ff43b58c79aa1bd64f94a
title: Considerations for Using Engage for Outlook
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_engage_outlook_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_engage_outlook_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7987eb5a0af6688ac2d2aa14fdb5bad1672afd955c939e31bd5ac7468b68398
description: When using Engage for Outlook, keep these considerations in mind.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Considerations for Using Engage for Outlook

When using Engage for Outlook, keep these considerations in mind.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Salesforce Engage is now known as Sales Emails and Alerts. You can expect to see the previous name in a few places until we replace it, including in the app itself.

- Users need an Engage license to use Engage for Outlook.
- Engage for Outlook has the same [system requirements as Outlook integration](https://help.salesforce.com/s/articleView?id=sales.app_for_outlook_system_requirements.htm&language=en_US).
- If multiple recipients are copied on the same email, all email opens are attributed to the first recipient in the To field. The user can change who open tracking is associated with by selecting a different record in the People component.
- Engage for Outlook uses Salesforce email templates. Classic templates from Account Engagement are unavailable.
- For more accurate tracking on one-to-many emails, [send a campaign to multiple leads or contacts](https://help.salesforce.com/s/articleView?id=mktg.pardot_send_engage_campaigns_to_multiple_leads_or_contacts.htm&language=en_US) from Salesforce instead.
- To prevent tracking false email opens, Engage for Outlook doesn’t track opens on the sending user’s IP address. If you send a test email and want to track the open, access it on a different network than it was sent from.
- When you send an email to an archived prospect with Engage for Outlook, the prospect isn’t unarchived, and the email activity isn’t tracked.
- Email attachments aren’t tracked. To track a file, add a link to a hosted Account Engagement file instead.
- Emails sent with tracking are logged to the activity history or timeline on the associated Salesforce records.