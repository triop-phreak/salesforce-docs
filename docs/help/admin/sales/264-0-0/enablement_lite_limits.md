---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b176f6caad3ac78f8d23d6d426eb1736ffcd02fc5b3e213806434c05ed8c92b6
title: Enablement Lite Considerations and Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/enablement_lite_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.enablement_lite_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01744319dfcd232c94e9521580cb999d660cc977b92a0fb90a7200119f86c5fa
description: Enablement Lite applies limits on programs and users and doesn’t include some related features like you get with full Enablement. Upgrading from Enablement Lite to full Enablement affects the permissions you assign and the analytics that your team is using to track program progress. After your full Enablement license expires, you won't be able to switch back to Enablement Lite.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Enablement Lite Considerations and Limitations

Enablement Lite applies limits on programs and users and doesn’t include some related features like you get with full Enablement. Upgrading from Enablement Lite to full Enablement affects the permissions you assign and the analytics that your team is using to track program progress. After your full Enablement license expires, you won't be able to switch back to Enablement Lite.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Limitations

Enablement Lite applies these limits on programs and users.

- You can assign the Enablement Lite permission sets to up to 15 users.
- You can create up to 300 unpublished programs but publish only 2.
- Enablement Lite doesn’t include Einstein Conversation Insights (ECI) like you get with full Enablement. When you check the status of prebuilt measures on the Enablement Settings page, ECI measures are available only if your company uses ECI.
- Enablement Lite doesn’t include surveys like you get with full Enablement. The default assessment survey, Discovery Call Assessment, isn’t provided. The Enablement Lite default permission sets still provide read access to surveys and create, read, edit, and delete access to related survey objects. You can give access to create surveys outside of these default permission sets.
- Enablement Lite doesn't support Einstein Coach for Feedback Request exercises.
- Enablement Lite includes prebuilt reports but no prebuilt dashboard like you get with full Enablement. On the Enablement Settings page in Setup, the option to refresh prebuilt reports applies to these Enablement Lite reports.
- Enablement Lite supports only sales programs in Lightning Experience.

## Upgrade Considerations

When you’re ready to upgrade from Enablement Lite to full Enablement, contact your Salesforce account executive.

Upgrading makes these changes.

- The Enablement Lite permission set license and default permission sets are replaced with the full Enablement permission set licenses, permission set groups, and permission sets. Reassign permissions to users who previously had Enablement Lite permissions. If you previously gave access to create surveys outside of the default Enablement Lite permission sets, you can assign the Enablement Resources Manager permission group, which includes access to create surveys by default. After reassigning permissions, users can continue creating and taking programs without any loss of data or functionality.
- The Enablement Lite prebuilt reports remain available but are no longer refreshed. In Enablement Settings, the option to refresh prebuilt reports starts applying only to the full Enablement reports and dashboard.

#### See Also

- [View Reports for Enablement Lite Programs](https://help.salesforce.com/s/articleView?id=sales.enablement_lite_analytics.htm&release=264.0.0&type=5 "If you’re trying Enablement Lite, find analytics for your published programs by navigating directly to Reports and opening the appropriate folder. Enablement Lite doesn’t include a prebuilt dashboard like you get with full Enablement and doesn’t include the View Analytics button on program record detail pages.")
- [Assign Permissions to Your Enablement Team](https://help.salesforce.com/s/articleView?id=sales.enablement_setup_assign_perms.htm&release=264.0.0&type=5 "Assign permissions to Enablement team members and users for managing programs, managing content, and taking programs. Give access to Enablement admins to access objects and fields when creating measures. Some options and settings are different depending on whether you’re working with Enablement Lite, full Enablement, or Partner Enablement programs.")
- [Designing Enablement Programs](https://help.salesforce.com/s/articleView?id=sales.enablement_build_parent.htm&release=264.0.0&type=5 "For all program types, you can design and assemble your own Enablement program from start to finish. Build Enablement milestones, add your exercise content, and organize your program in Program Builder. Review considerations and guidelines along the way.")
- [Launching Enablement Programs](https://help.salesforce.com/s/articleView?id=sales.enablement_publish_assign_parent.htm&release=264.0.0&type=5 "After you develop programs and measures in a sandbox, deploy them to production. Make Enablement programs available to users by publishing programs, assigning programs to users directly, and sharing programs so uses can self-enroll.")
- [Tracking Enablement Program Progress](https://help.salesforce.com/s/articleView?id=sales.enablement_analytics.htm&release=264.0.0&type=5 "See how users are performing against an Enablement program’s outcomes, milestones, and exercises. Prebuilt dashboards and reports provide insights to help you analyze how well Enablement programs are changing behaviors and improving business outcomes.")
- [Enablement Limits](https://help.salesforce.com/s/articleView?id=sales.enablement_limits.htm&release=264.0.0&type=5 "When creating Enablement measures, creating Enablement programs, and making programs available to users, keep limits for measures, programs, and enrollment in mind.")