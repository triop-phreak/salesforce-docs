---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ff37e68baa592fb2e0b12b30a45fd398e91abf14d45393879b18cbcef27e1c6
title: Tracking Email Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_emails_open_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_emails_open_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd4bd58d5ded566d51cc6cc017083d448198c4035a95ff3fb30177777b798dcb
description: You can track email engagement based on several different metrics, including email opens and link clicks. If you choose to track all email opens, Account Engagement inserts an invisible, single-pixel image into each HTML email. When a recipient opens the email, the image loads, and it’s counted as an HTML open.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Tracking Email Engagement

You can track email engagement based on several different metrics, including email opens and link clicks. If you choose to track all email opens, Account Engagement inserts an invisible, single-pixel image into each HTML email. When a recipient opens the email, the image loads, and it’s counted as an HTML open.

Open rates are difficult to measure accurately because some email clients turn off image loading, and some regulations limit the use of pixel tracking. Differences between email settings and email client features can also impact open tracking.

Here are a few examples.

- If an email client downloads images, and the recipient uses a preview pane, an email viewed in the preview is counted as opened.
- Some spam checkers and virus scanners trigger multiple email opens when they scan an inbox.
- Account Engagement can’t insert the tracking pixel into text emails.
- If open tracking is disabled, it turns off pixel tracking as well as implied open tracking based on link clicks.

- **[Define Email Tracking Settings](https://help.salesforce.com/s/articleView?id=mktg.mcae_pixel_tracking_define.htm&release=264.0.0&type=5)**  
    You can control whether Account Engagement tracks email opens, which are based on a tracking pixel in your HTML email sends. Email opens are tracked in all business units by default, but an admin can change the setting in each business unit as needed. Other settings are provided for click tracking and Advanced Email Analytics data tracking.
- **[Email Link Tracking](https://help.salesforce.com/s/articleView?id=mktg.pardot_emails_link_tracking.htm&release=264.0.0&type=5)**  
    Account Engagement uses your tracker subdomains to rewrite and uniquely track link clicks in emails. Some links aren't rewritten, based on where they come from or how they're formatted, and can’t be tracked.