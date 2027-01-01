---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64ab41b719c321cc49248d33670501381be67c2ec79258ff8cb6825875b7e026
title: Engagement Execution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_lsc_customer_engagement_execution.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_execution.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5fc385252d373a9dab7be6a6d5a29edaee9cc17564ef37041eaedd28a14f2f1c
description: Plan and run customer engagements more efficiently with improved remote engagement as well as desktop and new AI features. Expand your remote engagement capabilities by conducting visits through Microsoft Teams and automatically capturing key details. Shape strategies and drive informed execution by capturing field observations and validating them through collaborative insights. Manage visit records from the new Visit List and see which attendees primary account addresses match the visit location in the Attendees sidebar. Also, you can now open presentations and track engagement directly from the desktop Visit Engagement page. Sales reps and service agents can streamline workflows by managing visits within the Salesforce Service Console, alongside related records like accounts, cases, and medical inquiries.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Engagement Execution

Plan and run customer engagements more efficiently with improved remote engagement as well as desktop and new AI features. Expand your remote engagement capabilities by conducting visits through Microsoft Teams and automatically capturing key details. Shape strategies and drive informed execution by capturing field observations and validating them through collaborative insights. Manage visit records from the new Visit List and see which attendees primary account addresses match the visit location in the Attendees sidebar. Also, you can now open presentations and track engagement directly from the desktop Visit Engagement page. Sales reps and service agents can streamline workflows by managing visits within the Salesforce Service Console, alongside related records like accounts, cases, and medical inquiries.

- **[Shape Strategies by Using Collaborative Medical Insights](https://help.salesforce.com/s/articleView?id=release-notes.rn_customer_engagement_execution_medical_insights.htm&release=260&type=5)**  
    Capture observations directly from field interactions in the Life Sciences Cloud mobile app to understand trends and guide engagement strategies. Validate findings through peer upvoting and hierarchical grouping to make sure that high-priority concerns surface quickly. Drive informed execution plans in your team by using insights and shared knowledge to identify opportunities and mitigate risks effectively.
- **[Filter Admin Console Tiles Based on User Permissions](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_execution_filter_admin_console_tiles_user_permissions.htm&release=260&type=5)**  
    Show users only the tiles they need in the Admin Console by turning on Filter Admin Console Tiles Based On User Permissions. Use Life Sciences Customer Engagement Setup to make the change.
- **[Actionable List View and Quick Visit](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_execution_actionable_list_view_and_quick_visit_0.htm&release=260&type=5)**  
    Streamline mobile workflows with a custom list view designed for speed. The Actionable List View embeds configurable quick actions directly into the visit list card. Field representatives can perform routine tasks, such as sample drops and detailing, without clicking into the full record. With GoTo navigation that deep-links to specific sidebars within the Visit Engagement page, users spend less time navigating menus and can focus on completing tasks.
- **[Signature Page Screen Snapshot](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_execution_signature_page_screen_snapshot_0.htm&release=260&type=5)**  
    Ensure total audit readiness with a robust compliance enhancement that captures the exact context of an acknowledgement by a Health Care Provider (HCP). The Signature Page Snapshot automatically captures an image of the signature screen, including sample products, disclaimer text, and scrolled areas at the moment of sign-off. The snapshot is automatically attached to the visit record, providing verifiable proof of what's signed. This feature secures audit trails even if system configurations or legal text change in the future.
- **[Manage Visits from the Service Console](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_execution_manage_visits_from_the_service_console_1.htm&release=260&type=5)**  
    Sales reps can now multitask more efficiently with the integration of Visit Management directly into the Service Console. Instead of windows that cover the whole screen, Visit Engagement pages now open in subtabs so you can work on multiple records at once. High-volume users can now complete tasks faster with a unified workspace that lets them manage multiple records and preserve context across accounts, visits, and cases. With this new interface, users can easily view and edit visits alongside their primary workflows.
- **[Intelligent Content Integration in Web Visit](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_execution_intelligent_content_integration_in_web_visit_0.htm&release=260&type=5)**  
    This release integrates the intelligent content player in Web visits. Sales reps and Medical Science Liaisons (MSLs) can now present content from laptops with the same high-fidelity experience as the iPad app. It tracks detailed clickstream metrics and reactions, providing a 360-degree view of content effectiveness across both web and mobile platforms.
- **[Show Same-Address Attendees in the Sidebar](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_execution_show_same_address_attendees_in_the_sidebar_0.htm&release=260&type=5)**  
    Speed up data entry for group visits, such as Lunch and Learns, with smarter attendee suggestions. By default, the Attendees sidebar in Visit Engagement now shows the top five accounts that work at the same organization under the Same Address section. It also shows the top five affiliations. Related Contact Point Address data highlights the people physically present at the location so sales reps can identify and add relevant attendees with a single click.
- **[Changes to Trigger Handlers](https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_execution_changes_to_trigger_handlers.htm&release=260&type=5)**  
    The trigger handlers VisitConflictValidationHandler and DeleteVisitStdEventHandler are no longer available.