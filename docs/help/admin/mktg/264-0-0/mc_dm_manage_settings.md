---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04e0d511d7ded7883d542c8bc499578eefc945dcc94b88fae85f9a951e7f7f0b
title: Manage Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_manage_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_manage_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23f9395763926a92e44c97ce35cb982da4b5f2b36b2975cb657ca66de8834812
description: Distributed Marketing allows you to enhance your CRM with Marketing Cloud Engagement content to send relevant, on-brand content at every touchpoint. With administrator access, typically granted to marketers, connect a Marketing Cloud Engagement journey to a campaign, enable Quick Send, and customize Distributed Marketing to fit your needs.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Manage Settings

Distributed Marketing allows you to enhance your CRM with Marketing Cloud Engagement content to send relevant, on-brand content at every touchpoint. With administrator access, typically granted to marketers, connect a Marketing Cloud Engagement journey to a campaign, enable Quick Send, and customize Distributed Marketing to fit your needs.

1. **[Administer Default Greeting Options](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_administer_options.htm&release=264.0.0&type=5)**  
    To help control voice and tone, select the greeting options for standard Distributed Marketing users to choose from. Distributed Marketing automatically includes First Name and Full Name options, which can’t be edited or removed. If you use custom fields, such as Preferred Name, add up to eight more greeting options.
2. **[Administer Org-Wide Pending Member Table Defaults](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_customize_pending_table_org.htm&release=264.0.0&type=5)**  
    After contacts, leads, or person accounts are added to campaigns, standard Distributed Marketing users review campaign members to personalize content and to approve or reject them for receiving messages. You can define the default fields your users see. By default, the list of pending campaign members is sorted by the creation date, which is when the member was added to the campaign.
3. **[Administer Compliance and Approvals](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_approval_overview.htm&release=264.0.0&type=5)**  
    Ensure that your content remains on brand and legally compliant. Use a Salesforce Approval Process to route Distributed Marketing content to other Salesforce users to review, automatically block sends containing customer-defined restricted words, and define a list of domains that user-defined images can come from.
4. **[Administer the Personalization Experience Default Mode](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_admin_default_personalization.htm&release=264.0.0&type=5)**  
    Help business users more efficiently engage with distributed content by defining whether their personalization experience opens in edit or preview mode.
5. **[Administer the Email Header](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_administer_email_header.htm&release=264.0.0&type=5)**  
    Show business users who an email is going to, and who it is sent from, as part of the Distributed Marketing preview. The To information displays the standard Name and Email Address fields on the recipient’s contact or lead record. The From information displays the standard Name and Address fields on the record of the running user or record owner.
6. **[Administer Frequency Capping](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_administer_frequency_capping.htm&release=264.0.0&type=5)**  
    Define the maximum number of sends a user can initiate through Distributed Marketing. Users see the number of messages remaining before they send a message. When the cap is reached, sending is disabled until the cap is reset. The frequency send cap can be reset daily, weekly, or monthly. The cap resets at midnight in the user’s time zone and is a rolling reset. Sends are credited back 1, 7, or 30 days after they’re consumed. If your organization uses Bulk Sends, users can’t target an audience with more recipients than remaining sends.
7. **[Administer the Campaign Send Audience Batch Cap](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_administer_campaign_send_batch_cap.htm&release=264.0.0&type=5)**  
    Set the maximum number of campaign members that can be sent to at once when performing a Segmented Send. Reducing the number of individuals included in segments can help improve performance for customers who have backend processes based on campaigns or campaign members. If your organization uses Bulk Send, the batch cap doesn’t apply.
8. **[Track Activities with Distributed Marketing Reports](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_track_activities_with_dm_marketing_reports.htm&release=264.0.0&type=5)**  
    Distributed Marketing administrators can enable tracking for Distributed Marketing sends to provide visibility on what activities Distributed Marketing uses most.
9. **[Enable Send Scheduling](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_enable_send_scheduling.htm&release=264.0.0&type=5)**  
    Allow business users to schedule single and bulk send Quick Send messages for a future time and date. Messages are scheduled and sent in the running user’s time zone. Messages must be scheduled at least 5 minutes in the future and can be canceled up to 5 minutes before the send.
10. **[Enable Segmented Sends](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_segmented_sends.htm&release=264.0.0&type=5)**  
    You can specify which users can view segmented sends within a campaign. Segmented sends were previously the default.
11. **[Restrict Sending](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_restrict_sending.htm&release=264.0.0&type=5)**  
    Prevent business users from temporarily using content, or retire content permanently.

#### See Also

- [Quick Send Messages](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_set_up_quick_send.htm&release=264.0.0&type=5 "Quick Send messages enable your business users to rapidly send a single, personalized Marketing Cloud Engagement email or SMS message to contacts, leads, and person accounts from throughout the Salesforce platform.")