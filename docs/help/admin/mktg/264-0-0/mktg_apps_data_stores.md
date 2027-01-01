---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 010407e604995e758b7ae41da53bc30f556dd18dc98f4dc8b14be68e7923ab5e
title: Data Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_apps_data_stores.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_data_stores.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78330d782e63cb32e4e9251fff6252cca50c8800405e678d4984863770de7e39
description: When you import or stream data into a Salesforce Marketing app, you can be confident that it’s secure in our Trust Layer. The way data is imported and stored varies by product and implementation. Import tools, integrations, bulk actions, and APIs are provided so that you can select the best solutions for your business.
products:
  - Marketing
release: "264"
---
# Data Stores

When you import or stream data into a Salesforce Marketing app, you can be confident that it’s secure in our Trust Layer. The way data is imported and stored varies by product and implementation. Import tools, integrations, bulk actions, and APIs are provided so that you can select the best solutions for your business.

The next-gen features in Marketing Cloud Next use Data 360 to connect build a unified customer profile. To build AI agents or to use the latest content creation and automation tools, you must import data or deploy data streams to ingest data to Data 360 from your third-party systems. However, Marketing Cloud Account Engagement and Marketing Cloud Engagement store data in their own, separate architectures.

## Security

Your data is protected in transit and at rest, meaning that your uploads, imports, and data streams are secure. Using transport security and platform encryption ensures that your data is safe from outside actors. Within your org, data access is controlled by the permissions, rules, roles, and field-level security that you define.

For news and ideas about data security, see Salesforce blogs about [Security](https://www.salesforce.com/blog/category/security/)

## Billing

Some Salesforce products and features use a licensing model, a consumption billing model, or a combination of the two. Always review your contracts or contact an account executive to confirm how billing works in the apps that you use. For apps with Digital Wallet, admins can monitor consumption billing status.

See _Salesforce.com_: [Marketing Apps Pricing](https://www.salesforce.com/marketing/pricing/) or contact your account executive.

## Types of Data

Marketing apps can store and activate many types of data, such as demographic, firmographic, or behavioral data. The Salesforce platform helps you create data relationships and add new data over time, so that you can act on it. Individual Marketing apps have different guidelines for details such as preferred data formats and supported file types, so always review the Help content for a specific feature.

See _Trailhead_: [Understanding Data and its Significance](https://trailhead.salesforce.com/content/learn/modules/data-fundamentals-for-ai/understand-data-and-its-significance) or [Optimize Customer Data with Standard and Custom Objects](https://trailhead.salesforce.com/content/learn/modules/data_modeling/objects_intro?trail_id=force_com_admin_beginner)

## Ways to Import

Salesforce provides flexible options when it comes to getting data into your org. For certain tasks or users, a simple CSV import makes the most sense. For other jobs, it makes more sense to connect directly to an external source or use bulk options via API. Options vary by product, and sometimes by feature, based on which method is most effective.

For basic information about data imports and ingestion, see [Salesforce Data Import](https://help.salesforce.com/s/articleView?id=xcloud.importing.htm&type=5&language=en_US) and [Data Federation, Ingestion, and Modeling](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion_and_modeling.htm&type=5&language=en_US).