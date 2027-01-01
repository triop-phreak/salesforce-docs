---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd997a4867fe827050de3bc823deb84aac4beac87a8997ac0296bbd8ded29f56
title: 24.8 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_24_8_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_24_8_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0fe233be3ddda474aac9dc8d8012a76b2e04aba7cf0e4a7363c940ea64460a88
description: The B2C Commerce 24.8 release occurs July 23 , 2024 through Aug 22, 2024.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 24.8 Release

The B2C Commerce 24.8 release occurs July 23 , 2024 through Aug 22, 2024.

Stay current with all the important B2C Commerce product updates by reviewing the release notes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Block Unauthorized Access to Orders](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_order_allow_list.htm&release=264.0.0&type=5)**  
    The Order Preferences Storefront Order Access Allowlist, released in 24.5 in test mode, is fully functional and available to your storefront in Production. When enabled, storefront access to orders without a matching customer ID is now blocked unless the accessing controller is included on the Allowlist. If you aren’t yet limiting Storefront Order Access at all, enable the Allowlist feature on the Limit Storefront Order Access setting.
- **[Optimize Web Performance with Streamlined HTML](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_optimize_web_performance_with_streamlined_html.htm&release=264.0.0&type=5)**  
    Enhance your site’s SEO and user experience by compacting HTML lines, especially at the beginning of documents. This update is an automated feature added to maintain high performance and search visibility. It requires no user action. The change addresses the discontinuation of Cloudflare’s automatic compacting.
- **[Optimize Sandbox Resources Dynamically](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_optimize_sandbox_resources_dynamically.htm&release=264.0.0&type=5)**  
    Enhance your development environment by dynamically adjusting sandbox resource profiles. To manage performance and costs effectively, switch between medium, large, and xlarge profiles as needed. Automatic restarts and status checks ensure seamless transitions.
- **[Experience a More Efficient Workflow with the Control Center Lightning UI](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_experience_new_control_center_ui.htm&release=264.0.0&type=5)**  
    The updated Control Center UI now aligns with Salesforce Lightning Design System (SLDS) standards. This update enhances the user experience with a more consistent design. Users can still access the same workflows while enjoying a refreshed interface. The new Lightning UI is the Control Center default option and is widely used by the majority of customers. Except for the audit logs, this update removes all links to the Classic UI.
- **[Make Product and Price Book Updates with Granular Replication](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_make_product_updates_with_granular_replication.htm&release=264.0.0&type=5)**  
    Use the granular replication feature to select specific products and price table entries for replication from staging to production. This feature allows for targeted updates, ensuring your production data remains current without full-scale overhauls.
- **[Optimize On-Demand Sandbox Resource Management with the Usage Dashboard](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_optimize_ods_resource_management.htm&release=264.0.0&type=5)**  
    Take control of your on-demand sandbox (ODS) resource consumption with the Control Center Usage Dashboard now available for ODS administrators. This feature offers a comprehensive graphical overview of sandbox usage and credit spending over selectable time frames–daily, weekly, or monthly. Use the dashboard to make informed decisions about resource distribution and budget forecasts.
- **[Track Your On-Demand Sandbox Account Credit Balance in Real Time](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_track_ods_account_balance.htm&release=264.0.0&type=5)**  
    Monitor your organization’s on-demand sandbox (ODS) Account Credit Balance effectively with the new monthly credit consumption reports in the Control Center. Accessible to users with OpcRealmAccess privileges, this feature allows viewing of real-time credit balances at both the organizational and realm levels, facilitating better budget and resource decisions.
- **[Stay Informed with Real-Time On-Demand Sandbox Notifications](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_real_time_ods_notifications.htm&release=264.0.0&type=5)**  
    The on-demand sandbox (ODS) Notifications feature now offers real-time alerts for any activity within your sandboxes, directly within the Control Center. This enhancement aids ODS administrators in maintaining vigilant security and comprehensive activity tracking, crucial for audit and compliance purposes.
- **[Update On-Demand Sandbox Email with Ease](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_update_ods_email.htm&release=264.0.0&type=5)**  
    Simplify your on-demand sandbox (ODS) configuration with enhanced email management capabilities. Users with instance or realm-level access can now easily add or modify email addresses during sandbox creation or within the email settings, ensuring smoother setup and management of communication channels.