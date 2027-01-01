---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4987bd9f6e3aa3257974ad65726839b4f19755ce9a3fe408ea7c45811ed3aae0
title: Life Sciences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_lifesciences.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lifesciences.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e610900c2ba3477276556ac2a2623e6e2c0859242a0dc1edf90e19c8eda46d96
description: Enhance field agility and clinical efficiency with AI-powered tools and streamlined data management. Get started quickly by using a prebuilt Customer Engagement setup solution to install predefined objects and sample data. Field reps can now log visits by using voice commands and access intelligent, audio-based account briefings to prepare for engagements. Manage home health visits and maintain regulatory compliance through Microsoft Teams remote sessions, dynamic signature disclaimers, and automated communication cycles for Japanese market requirements.
products:
  - Cross Cloud
release: "262"
---
# Life Sciences

Enhance field agility and clinical efficiency with AI-powered tools and streamlined data management. Get started quickly by using a prebuilt Customer Engagement setup solution to install predefined objects and sample data. Field reps can now log visits by using voice commands and access intelligent, audio-based account briefings to prepare for engagements. Manage home health visits and maintain regulatory compliance through Microsoft Teams remote sessions, dynamic signature disclaimers, and automated communication cycles for Japanese market requirements.

Life Sciences Cloud is now Agentforce Life Sciences. You may see references to Life Sciences Cloud in our application and documentation.

- **[Life Sciences Features Released by Month](https://help.salesforce.com/s/articleView?id=release-notes.rn_life_sciences_monthly.htm&release=262.0.0&type=5)**  
    Life Sciences features and changes are released on a monthly basis. Check this page for the latest releases.
- **[Streamline Event Planning and Execution](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_event_management.htm&release=262.0.0&type=5)**  
    Drive greater operational efficiency with an intuitive event management framework that guides users through every stage of the event lifecycle. Use flexible workflow paths to surface role-specific actions that serve as built-in guardrails, keeping your events on track and compliant. Enforce budgetary constraints to monitor event expenses and manage event logistics with ease. On the day of the event, seamlessly complete event execution steps—from attendee sign-in to feedback collection—all from a single record page.
- **[Set Up Life Sciences Customer Engagement Using a Prebuilt Solution](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_go_solution.htm&release=262.0.0&type=5)**  
    Get started quickly with predefined objects, configurations, and sample data. The Agentforce Life Sciences Customer Engagement Solution turns on settings and installs core metadata, system configurations, FlexiPages, page layouts and business records required to try out the Life Sciences Customer Engagement core functionality. Using sample data, explore features for key personas, such as field users, account managers, and medical science liaisons. Or use your own business data to validate the solution against your specific requirements.
- **[Make Data Change Requests Accessible from the Record Page](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_data_change_request.htm&release=262.0.0&type=5)**  
    Help field reps save time by enabling them to track and manage data change requests directly from the Related tab of the record page.
- **[Engagement Planning](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagaement_planning.htm&release=262.0.0&type=5)**  
    Drive field agility and strategic planning by simplifying downtime entry workflows and unifying fragmented data for more cohesive engagement orchestration.
- **[Engagement Execution](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_execution.htm&release=262.0.0&type=5)**  
    Field reps can now log visits in the Life Sciences Cloud mobile app by using voice commands even while offline, and they can verify visit locations by using automated geolocation tagging. The mobile app and desktop site strengthen regulatory adherence by automating Massachusetts Controlled Substance Registration (MSCR) validation and dynamically displaying signature disclaimers based on a provider's language and country. Additionally, with optimized background synchronization, field teams have access to the latest data with improved performance. Enhance medical insight management with a custom web UI and hierarchical parent-child groupings. Simplify contact updates by allowing sales reps to add multiple communication channels directly from the consent management page.
- **[Institutional Doctor Accounts](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_ins_doc.htm&release=262.0.0&type=5)**  
    Track engagements with healthcare professionals (HCPs) within the context of an affiliated healthcare organization (HCO). Automatically generate ‌Institutional Doctor (Ins Doc) accounts from affiliation records to save time, reduce manual data entry, and ensure data accuracy. Use refined search to identify accurately Ins Doc accounts.
- **[Intelligent Content](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_intelligent_content.htm&release=262.0.0&type=5)**  
    Sales reps can build custom presentations and use interactive presentation tools across their devices to strengthen every interaction. Lead more meaningful sales conversations by accessing presentation materials, visit details, and related records in the same Service Console window. Install the Life Sciences Data Kit to access new email template data streams, mappings, and data model objects.
- **[Patient Engagement](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_patient_engagement.htm&release=262.0.0&type=5)**  
    Maintain care consistency by restricting task creation during work orders and streamline home visit scheduling with Home Health.
- **[Provider Engagement Compliance](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_provider_engagement_compliance.htm&release=262.0.0&type=5)**  
    Support Early Post-Marketing Phase Vigilance (EPPV) and Medical Information Delivery (MID) regulatory requirements by using Agentforce Life Sciences' Provider Engagement Compliance. To establish compliance during new product launches, configure periodic communication cycles. Sales reps can track compliance cycles to make sure that the regulatory requirements are met.
- **[Update LifeSciConfigRecord Files for New Profile Naming Format](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_update_profile_assignments_config_deployments.htm&release=262.0.0&type=5)**  
    LifeSciConfigRecord metadata files now use human-readable file names instead of org-specific profile IDs for profile-level and user-level configuration records in hierarchical categories. Records that follow the `[CategoryName]_[ProfileId or UserId]` naming convention, such as those created through the Admin Console, are affected. The `assignedTo` field on LifeSciConfigRecords with a custom profile assignment also includes a `Custom-` prefix. These changes prevent duplicate record errors and failed deployments when you move configuration records between orgs.
- **[New and Changed Connect REST API Resources in Life Sciences Cloud](https://help.salesforce.com/s/articleView?id=release-notes.rn_lifesciences_connect_apis.htm&release=262.0.0&type=5)**  
    Connect REST APIs help customers, and partners integrate with Salesforce software and UIs.
- **[New and Changed Objects for Life Sciences](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_new_changed_objects.htm&release=262.0.0&type=5)**  
    Do more with the new and changed Life Sciences objects.
- **[New and Changed Life Sciences Metadata Types](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_new_change_metadata_api.htm&release=262.0.0&type=5)**  
    Make the most of the new and changed metadata types of Life Sciences Cloud.