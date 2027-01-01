---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b974f21766c8119fa24960b526e807789a24e2a28627f96b0b624444083d003
title: Intelligent Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_lsc_customer_engagement_intelligent_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_intelligent_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cbff928c28d365fbf89c01a962eeaaafffd9056f775b186071dbc76e0fd19c6
description: Track how healthcare professionals (HCPs) interact with specific presentation elements to understand which content drives engagement. Record which email fragments sales reps include in communications to healthcare professionals. Set retention periods for interaction data to manage storage in your org.
products:
  - Cross Cloud
release: "264"
---
# Intelligent Content

Track how healthcare professionals (HCPs) interact with specific presentation elements to understand which content drives engagement. Record which email fragments sales reps include in communications to healthcare professionals. Set retention periods for interaction data to manage storage in your org.

- **[Capture Detailed Interaction Data Within Presentation Pages](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_in_content_interaction_tracking.htm&release=264.0.0&type=5)**  
    Go beyond page views to gain deeper visibility into how healthcare professionals (HCPs) engage with your presentation content. Use the trackInteraction function in your HTML slides to track specific interactions within each presentation page, such as button taps, link clicks, and video plays. Life Sciences Customer Engagement captures the account and visit details with each interaction so that you can report on presentation effectiveness and refine your content strategy.
- **[Manage Data Retention for Presentation Interactions](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_intelligent_content_data_retention.htm&release=264.0.0&type=5)**  
    Prevent interaction data from accumulating indefinitely as your sales reps deliver presentations to healthcare professionals (HCPs). Define a retention period for the presentation click stream records that track page views and content engagement. Run cleanup manually, or schedule a job to run automatically to avoid running out of storage in your org.
- **[Track Email Fragment Usage Across Your Field Team](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_email_fragment_usage_tracking.htm&release=264.0.0&type=5)**  
    See which email fragments your sales reps include when corresponding with healthcare professionals (HCPs). Report on fragment usage across email templates, products, and time periods to measure content effectiveness. Sending an email generates a Life Science Email Fragment record for each included fragment, capturing a snapshot of that fragment's version and content. Subsequent edits to a fragment don't affect existing tracking records, so you always have an accurate, auditable history of what your reps communicated.
- **[Work Faster in the Content Library and Presentation Player](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_intelligent_content_player_improvements.htm&release=264.0.0&type=5)**  
    Field users can now open inquiries and start surveys for the main account directly from the presentation player menu without interrupting the interaction. On the desktop site, Inquiry and Survey quick actions are also available for each account in the Attendees list, providing a consistent experience across devices. In the mobile app, the content library now shows four presentation thumbnails per row, making it easier to find the correct content. Updated button styling makes navigation easier, and drag handles make slide reordering smoother in custom presentations.
- **[Reach the Right Healthcare Professionals with Automatic Email Selection on Mobile](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_field_email_best_email_mobile.htm&release=264.0.0&type=5)**  
    To improve engagement and response rates, the Life Sciences Cloud mobile app now selects the best opted-in email addresses automatically. Email recipients now also appear in the same order as on the desktop site for a consistent experience across devices. The recipient list is ordered based on the preference rank on contact point email records, with ranked addresses appearing first in ascending order, unranked addresses appearing next, and ties broken alphabetically. Your field users can also select different available email addresses based on your organization's consent settings.
- **[Expand Data 360 Insights by Using Email Fragment and Presentation Data Streams](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_email_fragment_data_cloud.htm&release=264.0.0&type=5)**  
    Enrich your Data 360 integrations with new and updated bundles in the Life Sciences Data Kit. A new Email Message Fragment data model object and data stream capture the fragments that your sales reps include in each sent email. Expanded Email Message data stream mappings capture send status, scheduling, consent, and template details. Updated Presentation Click Stream Entry data stream mappings record in-content interactions, such as video plays and button taps.
- **[Select Predefined Email Subjects on the Desktop Site](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_field_email_subjects.htm&release=264.0.0&type=5)**  
    When an email template includes one or more subjects, sales reps can select one from the dropdown on the desktop site no matter how you configure subject settings. The settings that specify whether sales reps can edit subjects control only whether they can enter their own subjects manually. Sales reps can enter their own subjects only when settings are enabled on both the Email Settings page and in each email template's details. Previously, the desktop site hid the dropdown and used a fixed subject when either setting was off, while sales reps could select subjects from a dropdown in the Life Sciences Cloud mobile app.