---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42db43e088f7535c3de76fbef8d9992e7511ff32c9921b2ce8e817ee402fe083
title: Presentations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_intelligent_content_presentations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_presentations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afb805b9d8a4b5dc5ff591f881858ae7ea51ccef5135a3c6cce8dde13dde36bd
description: Streamline content management so that field users can deliver tailored presentations to healthcare professionals (HCPs) during face-to-face and remote interactions. Create and manage effective presentations that use the most current materials. Give users access to the right content at the right time by using activation dates and linking presentations to specific products, messages, and territories. Use feedback and engagement metrics from every interaction to improve marketing strategies and make content more relevant.
products:
  - Life Sciences
release: "264"
---
# Presentations

Streamline content management so that field users can deliver tailored presentations to healthcare professionals (HCPs) during face-to-face and remote interactions. Create and manage effective presentations that use the most current materials. Give users access to the right content at the right time by using activation dates and linking presentations to specific products, messages, and territories. Use feedback and engagement metrics from every interaction to improve marketing strategies and make content more relevant.

Managing, presenting, and optimizing content involves multiple stakeholders throughout each presentation's lifecycle. With Intelligent Content:

- Admins can upload approved presentations and pages by using the Admin Console or content management REST API resources. Then, they can manage distribution and maintain granular control over content visibility, activation, and expiration.
- Field teams can use the content library to find approved, up-to-date presentations that are tailored to each interaction—even offline. In the presentation player, users have the flexibility to deliver personalized presentations, use interactive tools, and capture HCP feedback in real time.
- Commercial teams can leverage data-driven insights and HCP engagement patterns to improve messaging and optimize presentation content based on what resonates most with HCPs.

- **[Get Your Org Ready for Presentations](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_get_ready.htm&release=264.0.0&type=5)**  
    Before you get started with Intelligent Content, complete a few tasks to prepare your org for presentations.
- **[Mobile App Configuration for Presentations](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_dbschema_metadata.htm&release=264.0.0&type=5)**  
    Set up object metadata cache configurations for Life Sciences presentation objects. Generate a metadata cache to package the object schema configuration that the Life Sciences Cloud mobile app uses for online and offline access. This configuration defines how the mobile app fetches and stores the necessary metadata when a network connection is unavailable to provide a seamless experience whether users are online and offline.
- **[Configure Presentation Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_settings.htm&release=264.0.0&type=5)**  
    Presentation settings help to manage how your field users can find, share, and work with presentations in the content library and the presentation player. Manage data tracking, feedback capture, search settings, sharing settings, and so on. For granular control, apply settings for the entire org, for certain profiles, or for specific users.
- **[Add Actions for Presentations](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_add_actions.htm&release=264.0.0&type=5)**  
    Enable field users to open the content library from the account list. Give field users the option to capture medical inquiries or use surveys in the presentation player.
- **[Create and Manage Presentations](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_create_manage.htm&release=264.0.0&type=5)**  
    Use a centralized content management hub to manage presentations throughout their lifecycle. Create presentations by uploading source files, or assemble new presentations from existing pages in your org. Make sure that field users can access relevant content by linking presentations to specific products and messages and distributing presentations to specific territories. To help ensure compliance and consistency, manage version control and activation schedules.
- **[Expand Presentation Search Capabilities](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_expand_search.htm&release=264.0.0&type=5)**  
    Extend search results to make it easier for users to find presentations in the content library. Set up a custom text field to store searchable values, and use a record-triggered flow to populate it. In the content library, users can search by page properties, linked products, and key messages.
- **[Smart Content Search](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_search_file_content.htm&release=264.0.0&type=5)**  
    Expand your search beyond just presentation names and metadata properties. Use Data 360 to create an index of searchable strings from your presentation content. In the content library, your field users can find presentations by searching within presentation content and see why presentations match their search terms.
- **[Recommended and Targeted Presentations](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_recommended_targeted.htm&release=264.0.0&type=5)**  
    Help your field users deliver the most relevant and effective content for each account and healthcare professional (HCP). Targeted presentations help to make sure that users see and present only the right content. Recommended presentations suggest the best content to use during interactions.
- **[Send Presentations as Links](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_send_as_link.htm&release=264.0.0&type=5)**  
    Help your users improve engagement with healthcare professionals (HCPs) by sending presentations as secure links. Field users can select multiple presentations and embed links automatically into approved email templates, and HCPs can review presentations in a dedicated portal without downloading email attachments. Links reflect the latest version of the presentation and expire after a defined amount of time, so HCPs know they’re seeing the most up-to-date content. Rich engagement data—including pages viewed, time spent per page, and the HCP’s navigation path—helps you to optimize presentations for future interactions.
- **[Understand Mandatory Pages in Presentations](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_mandatory_pages.htm&release=264.0.0&type=5)**  
    Mandatory presentation pages help to keep interactions compliant by making sure that field users present specified key messages, disclaimers, or safety information. When you configure presentations, you can designate specific pages as mandatory to prevent users from bypassing or overlooking critical content.
- **[Presentation Metrics](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_metrics.htm&release=264.0.0&type=5)**  
    When sales reps deliver presentations, metrics are tracked during the interaction so that you can get detailed insights into usage and performance. Engagement data is captured in presentation click stream entry records. To analyze engagement and improve presentation strategy, build custom reports and dashboards by using presentation click stream entry data.

#### See Also

- [Compare the Life Sciences Cloud Mobile App and Desktop Site](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_mobile_desktop_comparison.htm&release=264.0.0&type=5 "Here are some highlights of how the Life Sciences Cloud mobile app compares with the desktop site.")