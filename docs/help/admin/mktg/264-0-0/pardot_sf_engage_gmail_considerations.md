---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60e920a566ebce73b7775d4b883f40457cd886c517409fc0a3660092980ab3fb
title: Considerations for Using Engage for Gmail
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_engage_gmail_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_engage_gmail_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25fa45771ad70dfd44cf473cc1f5f415b033591b1b29758e771c70b5d3026f9a
description: When using Engage for Gmail, keep these considerations in mind.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Considerations for Using Engage for Gmail

When using Engage for Gmail, keep these considerations in mind.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note The Engage for Gmail Chrome extension was retired and is no longer supported. See [Marketing Cloud Account Engagement: Engage or Gmail Chrome Extension Retirement](https://help.salesforce.com/s/articleView?id=000927354&type=1&language=en_US).

## General

- To use Engage for Gmail, the Salesforce user’s profile must have the API Enabled permission.
- Your Engage for Gmail session lasts as long your Salesforce session is set to persist in your Salesforce org’s settings.

## Sending Emails

- Emails sent with Engage for Gmail are sent through Google’s email servers.
- When you send a Sales Emails and Alerts email to a recipient that isn’t an existing lead or contact in Salesforce, you’re prompted to create a lead or contact. The new record is synced to Account Engagement and creates a prospect.
- If a prospect is archived, you can’t send the prospect an Engage for Gmail message, and the prospect’s marketing actions aren’t displayed.
- You can send to only one recipient at a time.
- You can’t select a template until you enter the recipient’s email address.

## Tracking and Logging Emails

- If the Sync plug-in email setting is enabled on your connector, emails are logged to the lead or contact activity history with “Engage Gmail Email” prepended to the subject.
- If you have multiple prospects with the same email address, the extension prompts you to select which Salesforce record to track the email on.
- Engage for Gmail overwrites all pasted links with a tracked link URL and inserts an open tracker into the email body content.
- Email opens and clicks are tracked in Account Engagement.
- The Email Plug-in Campaign dropdown in Account Engagement Settings defines the campaign for your Engage for Gmail email sends. To avoid errors, don’t archive the Email Plug-in Campaign.

## Google and Chrome Extension Compatibility

- If you use other Gmail extensions, minimize them to use the Engage for Gmail side panel.
- The Engage for Gmail side panel isn’t compatible with Gmail Lab features or some other Chrome extensions.
- Engage for Gmail is updated for Google’s Scheduled Release track. If you’re on Google’s Rapid Release track, it’s possible to experience issues until the extension is updated in line with the Standard Release track.
- If you want to use your Gmail signature with Engage email templates, in Chrome, navigate to **Extensions** | **Engage for Gmail** | **Options**. Select **Preserve Gmail Signature**.

## Using Variable Tags and Merge Fields

- Engage for Gmail doesn’t support View Online variable tags or merge fields.
- Prospect variable tags and merge fields populate in the email, but account variable tags and merge fields don’t.
- Prospect variable tags and merge fields must be included in the template. You can’t add variable tags or merge fields directly in Gmail.

#### See Also

- [Provide an Online Version of an Email](https://help.salesforce.com/s/articleView?id=mktg.pardot_view_online_link.htm&release=264.0.0&type=5 "Use the View Online link to provide an online version of your email that your recipients can view in their browser.")