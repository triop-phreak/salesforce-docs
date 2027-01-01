---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7093bba744ffc0d8c1fe88f1305128c02ad441b46c0cda6823e26a2daa649d2e
title: Consumption Insights Dashboard (Data 360 Reports)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_ootb_reports_prepare.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_ootb_reports_prepare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94c6e8dabdc29968c2454dbb03c24f9a5151114d95227a2ff2d1e5fddd369bc0
description: As part of Data Cloud provisioning, the Consumption Insights dashboard is installed. This Data 360 dashboard contains several predefined (out-of-the-box) reports that were built using standard consumption tags. How you complete the configuration to view the reports depends on if you're a new or existing Data 360 customer.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Consumption Insights Dashboard (Data 360 Reports)

As part of Data Cloud provisioning, the Consumption Insights dashboard is installed. This Data 360 dashboard contains several predefined (out-of-the-box) reports that were built using standard consumption tags. How you complete the configuration to view the reports depends on if you're a new or existing Data 360 customer.

We'll make several attempts to install the dashboard in your org. If an error occurs with the report installation, we attempt at least once a day to install the reports. In this situation, check back the next day. If you don't see reports within a couple days, contact Salesforce Customer Support for assistance.

## Provide Users Access to View the Dashboard

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/images/icon_note.png)

Note Data Cloud governance features are enabled by default for new orgs, but you must create policies to grant data access. Create an Allow All policy if granular control isn’t needed. In existing orgs, Data Cloud includes a day zero Allow All policy out of the box to preserve access based on current permission sets and data space mappings. Review [Data Governance Considerations](https://help.salesforce.com/s/articleView?id=data.c360_a_before_you_begin_data_gov.htm&type=5&language=en_US) to learn about data spaces, permission sets, and access policies.

To allow users to view the dashboard and reports, be sure that users have these permissions, or ask a Salesforce admin to add them to a new or existing permission set:

- System permission: Allow access to view reports in Data Cloud Reporting
- System permission: Allows user access Data Cloud
- Access to the data space that contains the TenantEnrichedUsageEvent data lake object (DLO)

## Share the Dashboard and Report Folders with New Users

When the reports are installed, all Digital Wallet users have access to the dashboard and report folders. After installation, a Salesforce admin must manually share the dashboard and report folders with any newly-added users.

## Add the TenantEnrichedUsageEvent DLO to a Data Space

The dashboard and reports are built from data and consumption tags from the TenantEnrichedUsageEvent DLO, which enables the reports to provide deeper insights beyond just standard consumption summaries.

Add the TenantEnrichedUsageEvent DLO to the default data space or any existing data space:

- If you have associated the TenantEnrichedUsageEvent DLO with a data space, then you're good to go. You have access to the data you need to view the Consumption Insights dashboard, or create your own custom reports using consumption tags.
- If you haven't associated the TenantEnrichedUsageEvent DLO with a data space, add it to the default data space or any existing one based on your data segregation and governance strategy. See Salesforce Help: [Add Data to a Data Space Using Data Lake Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_add_data_lake_objects_to_a_data_space.htm&language=en_US). If you don't already have an existing data space that you want to use for this purpose, you can [create a new one](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_create.htm&language=en_US) (whether you require an add-on license depends on your edition).

- **[Access and View the Consumption Insights Dashboard](https://help.salesforce.com/s/articleView?id=xcloud.wallet_ootb_reports_view.htm&release=264.0.0&type=5)**  
    The Digital Wallet Consumption Insights dashboard gives you an easy entry point to the out-of-the-box (predefined) reports that leverage standard consumption tags. These reports give you a granular view of your consumption by agent, action, and other consumption sources. Each dashboard widget shows a bar chart so you can quickly visualize consumption information, and has a link to its corresponding report.

#### See Also

- [_Salesforce Help_: Manage Data Spaces](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm&language=en_US)
- [_Salesforce Help_: Share a Lightning Report or Dashboard Folder](https://help.salesforce.com/s/articleView?id=analytics.rd_folders_share_enhanced.htm&language=en_US)