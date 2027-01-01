---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee07a1bb8691f9a8c746155989a2d14dde54322ab6d921fb8a6370c1c4d1c835
title: Email and Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mktg_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4851dd67520ae35bc369f251ca816b1993d427191dd5bb5f54dd17158d856084
description: Test personalization content in emails by previewing as a recipient, fix tracked links in sent emails, and get more language support for email content. Use recommenders to personalize images that you include in emails, and monitor and fix deliverability issues in real time.
products:
  - Cross Cloud
release: "264"
---
# Email and Messaging

Test personalization content in emails by previewing as a recipient, fix tracked links in sent emails, and get more language support for email content. Use recommenders to personalize images that you include in emails, and monitor and fix deliverability issues in real time.

- **[Customize Your Email Designs with CSS](https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_email_CSS.htm&release=264.0.0&type=5)**  
    Apply custom styling with CSS to your email without switching to Code View. Define global styles, custom fonts, and media queries in the email head while retaining component-based editing for your content.
- **[Use Hosted Images in Email](https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_email_image_URLs.htm&release=264.0.0&type=5)**  
    When authoring email content, copy a URL from a published Salesforce CMS image and use it in your email's custom HTML. With image refresh enabled, future sends of the email message use updated images without requiring an email republish.
- **[Test Personalized Content as Any Recipient](https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_preview_test.htm&release=264.0.0&type=5)**  
    Extend message preview and testing to list, individual, and campaign recipient types across email, SMS, WhatsApp, mobile app, and RCS. For each recipient type, verify personalized content with sample Apex input and content variable values from an activation, event, Salesforce record, or Apex class. To fix errors before you send, review and edit the rendered JSON output directly.
- **[Fix Tracked Links with Post-Send Link Editing](https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_email_fix_tracked_links.htm&release=264.0.0&type=5)**  
    If a marketer must change a tracked email link, Salesforce Customer Support can now update the destination URL directly by using an internal support tool. No resending or engineering workaround required. Changes apply to all sends of that published content version and take effect for subsequent clicks within approximately 5 minutes. If a link contains a merge field, it’s redirected to one static URL. All edits are audited with user, timestamp, and old and new values.
- **[Track Link Engagement with UTM and Custom Link Parameters](https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_manage_link_parameters.htm&release=264.0.0&type=5)**  
    To measure how audiences engage across messaging channels, automate your link tagging, eliminating the need to add and maintain link parameters manually for every link. Apply standard UTM (Urchin Tracking Module) parameters for all links used in a business unit, content record, or individual link. Add a fallback value to each parameter so links stay tagged even when an editor doesn't add specific parameters.
- **[Localize Emails Faster with Built-In Language Variants](https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_translate_variants.htm&release=264.0.0&type=5)**  
    Marketers can now manage multilingual email content directly in Email Builder without disrupting layout. Translate an email into a target language using a built-in agent, and refine each variant in the component, code, or text view. Confirm that localized content looks right for each variant before sending.
- **[Choose the Best Content with Recommenders](https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_choose_with_recommenders.htm&release=264.0.0&type=5)**  
    Automatically select the best content for each email recipient at send time. ML-based Recommenders use each recipient's profile and engagement history to pick an optimal image file from a pool that you define. The recommender keeps learning from opens and clicks to improve future selections.
- **[Address Email Deliverability Issues with Recommended Actions](https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_email_deliverability.htm&release=264.0.0&type=5)**  
    Use Recommended Actions in Campaign Deliverability to identify critical and warning conditions affecting email deliverability and engagement. Review affected campaigns and segments, and follow remediation steps for the metric. Use recommendations at the account or campaign level.
- **[Monitor Email Deliverability Health with Sender Rating Alerts](https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_monitor_email_deliverability.htm&release=264.0.0&type=5)**  
    Use Campaign Deliverability to track your email program's health with a Sender Rating score from 0 through 100. Receive automatic alerts when key metrics enter warning or critical ranges. Review affected campaigns and recommended actions to address the condition.
- **[Send Multiple Personalized Attachments with the Direct Send API](https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_email_send_personalised_attachments_with_the_direct_send_api.htm&release=264.0.0&type=5)**  
    Send related documents together in one email instead of splitting them across several. Attach up to three documents to a single email in file types beyond PDF, such as images, Word, Excel, PowerPoint, CSV, and calendar files, up to 10 MB in total. Send personalized attachments by choosing a different file for each recipient. The Direct Send API checks file type, size, and attachment count before sending the email.
- **[Archive High-Volume Emails in Your Own Cloud Storage](https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_email_archiving.htm&release=264.0.0&type=5)**  
    Store copies of your sent marketing emails directly in your Microsoft Azure cloud storage with Data 360. This archive option supports high sending volumes, so that large senders can keep copies of every sent email without hitting the Salesforce Archiving throughput ceiling. After archiving, query and retrieve email copies from the storage location on your own schedule.
- **[Route Outbound Emails Through Your Own Mail Servers](https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_email_relay.htm&release=264.0.0&type=5)**  
    Meet compliance mandates by routing marketing emails through your own mail servers instead of the public internet. Configure an email relay, assign sending domains, and authorize IP addresses. To maintain deliverability, email relay supports the full delivery lifecycle, including bounces, replies, and complaints.
- **[Archive Outbound Emails with Compliance BCC](https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_email_compliance_bcc.htm&release=264.0.0&type=5)**  
    Send a copy of every outgoing email to a designated email address for archival and regulatory purposes. Configure a default blind carbon copy (BCC) address at the org level. You can also control whether individual campaigns can override the setting. Each email sent to a carbon copy (CC) and BCC recipient consumes a Salesforce Message Credit.
- **[Track and Audit Messages with Send Time Attributes](https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_send_time_attributes.htm&release=264.0.0&type=5)**  
    Capture custom values, such as coupon codes, account numbers, or flight numbers, at the moment, a message is sent. Send time attributes store these resolved values with the send event so you can use them as report filters, segment criteria, or export fields.
- **[Analyze Bounces and Sender Details with New Email Engagement DMO Fields](https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_analyze_bounces_and_sender_details_with_new_email_engagement_dmo_fields.htm&release=264.0.0&type=5)**  
    Pinpoint why an email bounced and view sender details with additional Email Engagement Data Model Object (DMO) fields. For bounce events, check BounceSubCategory and SmtpEnhancedCode fields. For email events, check MessagePurpose, FromName, and FromAddress fields.