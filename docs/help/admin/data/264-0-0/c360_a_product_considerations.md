---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b9bd41344baea11d14ff0e1a3073deb7d74177f6a03885b54c4a05cedb06d97
title: Get Started with Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_product_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_product_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a95dc7f8cec71b7a60e56c3f0023f2f9071e2fd32f530be449f3042ffa0acf8
description: Before you begin with Data 360, review the checklist, considerations, and product navigation.
products:
  - Data 360
release: "264"
---
# Get Started with Data 360

Before you begin with Data 360, review the checklist, considerations, and product navigation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note

As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

To get ready for Data 360, teams should:

- Understand the guidelines and limitations that impact billing.
- Review brand management and organization structure used in Data 360.
- Decide on a data strategy by reviewing data model concepts.
- Analyze existing data and data sources.
- Discuss using unified profiles.
- Identify users and their needed permissions.
- Create goals and determine data usage.

## Checklist and Considerations

Download the interactive PDF worksheet: [Data 360 Checklist and Considerations](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/Data360_Checklist.pdf).

[![Data 360 Checklist and Considerations](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/d360_checklist.jpg)](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/Data_Cloud_Checklist.pdf)

## Navigation Options

Find Data Cloud in the App Launcher after provisioning.

![Search for Data Cloud from App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/AppLauncher_2025.jpg)

## Tab Navigation

On the Data Cloud home page, find features through tabs.

![Data Cloud home page with callouts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/DC_CO_Home_Tabs.png)

Ingest, connect and model data with the Data Streams, Data Lake Objects, and Data Model (1) tabs. View connected data and unified profiles with Data Explorer and Profile Explorer (2). Create match and reconciliation rules to unify individual records with the Identity Resolutions (3) tab. Calculate metrics and build streaming insights from the Calculated Insights (4) tab. The Data Cloud Setup gear (5) is where system admin and users with the Data 360 Architect permission set configure Data 360 features.

## Left Side Navigation

Users can now enable a new navigation pattern in Feature Manager. Instead of using tabs, job-based categories organize features based on related tasks and implementation order.

![Left side navigation with Govern & Secure highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/LeftSide_Nav_12Apr2026.jpg)

Find features grouped into categories.

- **Connect & Unify:** Connect Salesforce or external data into Data 360, standardize and harmonize the data, and create unified profiles.
- **Govern & Secure:** Provide users access to the right data at scale with data spaces, and add governance through tagging, classification, and policy-based controls.
- **Process & Enrich:** Prepare your data for search and AI with intelligent processing methods.
- **Explore & Optimize:** Explore your data with clicks, natural language, or SQL. Optimize your data for fast, efficient lookups by creating a data graph and a secondary index.
- **Analyze & Predict:**Use your data to generate metrics and reports, ask questions, and build AI and semantic models.
- **Segment & Act:** Build and activate segments, manage communications channels, and take external action.

![Graphic divider](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/Comms_DC_Divider_tan.png)

- **[Set Up and Turn On Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&release=264.0.0&type=5)**  
    Capture, unify, segment, and activate your customer data with Data 360. Automatic provisioning occurs for most orgs that have a Data Cloud license. However, if auto provisioning isn't available or if you’re working in a Developer Edition or sandbox org, you must manually enable it.
- **[Create Data 360 Users and Assign Permissions](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_walkthrough.htm&release=264.0.0&type=5)**  
    Create users and provide access to Data Cloud features like identity resolution, transforms, and calculated insights.
- **[Data 360 Licenses, Billing, and Limits](https://help.salesforce.com/s/articleView?id=data.c360_a_licenses_billing_limits.htm&release=264.0.0&type=5)**  
    How you pay for data services provided by Data 360 depends on how your Data 360 org is licensed. Your licenses determine both billing method and limits for your org. We recommend working with your account exec before buying Data 360 or when your contract renews to ensure your license is the best choice based on your usage and growth potential.
- **[Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&release=264.0.0&type=5)**  
    You can enable Data 360 features using the Feature Manager. This screen is visible only when there are one or more features to enable or disable.
- **[Data 360 Lifecycle Management](https://help.salesforce.com/s/articleView?id=data.c360_a_lifecycle_management_cleanup.htm&release=264.0.0&type=5)**  
    To manage your Data 360 lifecycle you can renew your license or delete your Data 360 instance to reset the org. To keep your Data 360 instance, renew your license within the 120-day grace period. To set up a new Data 360 instance with an active license, use the Data 360 cleanup process to delete its associated data, metadata, and configurations. You can also use the cleanup process to connect your org as a Data Cloud One companion to an existing Data 360 instance.
- **[Data Source Configuration in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_connection_tasks.htm&release=264.0.0&type=5)**  
    To connect data sources, review the admin tasks that must be completed first. After they’re configured in Data Cloud Setup, data streams can be created for each data source. Find information about all the varieties of data source connectors, their configuration, and data stream setup under Connect Data.
- **[Data Target Configuration in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_target_configuration_in_data_cloud.htm&release=264.0.0&type=5)**  
    To configure data targets, review the admin tasks that must be completed first.
- **[AI and Data Usage in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_einstein_data_usage_in_data_cloud.htm&release=264.0.0&type=5)**  
    AI is built on data. Review this table to find out which AI models Data 360 features support and the implications of turning off access to a model.
- **[General Set Up Tasks in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_admin_maintenance_tasks.htm&release=264.0.0&type=5)**  
    In addition to provisioning and connecting data sources, learn about additional tasks completed in Data Cloud Setup.
- **[Data 360 Usage and Access Changes](https://help.salesforce.com/s/articleView?id=data.c360_a_changelog_usage_and_access.htm&release=264.0.0&type=5)**  
    Changes to documentation about Data 360 licensing, feature availability, limits, billing, and permission sets are logged in this document.

#### See Also

- [_Salesforce Help_: Find Your Functional Domain](https://help.salesforce.com/s/articleView?id=data.c360_a_find_your_functional_domain.htm&release=264.0.0&type=5 "Data 360 runs on both Salesforce's first-party infrastructure and public cloud infrastructure, referred to as a functional domain (FD). Use these steps to find your Data 360 instance so that you can understand the impact when there’s an unforeseen incident or if you have a support case where additional information is required.")