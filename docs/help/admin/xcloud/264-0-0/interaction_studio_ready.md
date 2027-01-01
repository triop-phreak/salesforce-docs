---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1e59e762b9368ba494e23a072c13401387184ad5c3e981b24ba98f8a5e99af6
title: Prepare Marketing Cloud Personalization to Receive Promotion Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/interaction_studio_ready.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.interaction_studio_ready.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2ed2a3e46d0d44325ebea289c245270c746b6da98b3c0bbd0d48787785dc1b9
description: After you send your Promotion, Promotion Market Segment, and other Loyalty Management data to Marketing Cloud, prepare Marketing Cloud Personalization (formerly Interaction Studio) to receive the data from Marketing Cloud.
products:
  - Loyalty Management
release: "264"
---
# Prepare Marketing Cloud Personalization to Receive Promotion Data

After you send your Promotion, Promotion Market Segment, and other Loyalty Management data to Marketing Cloud, prepare Marketing Cloud Personalization (formerly Interaction Studio) to receive the data from Marketing Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Orgs that have the B2C - Loyalty, B2C - Loyalty Plus, B2B - Loyalty, Loyalty Management - Growth, or Loyalty Management - Advanced license, Data Cloud, and Interaction Studio in Marketing Cloud enabled.</td></tr></tbody></table>

To ensure Marketing Cloud Personalization receives data from Marketing Cloud, complete these steps in Marketing Cloud Personalization:

1. [Add Marketing Cloud SFTP account](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_add_ftp_accounts.htm&type=5&language=en_US).
2. [Create an SFTP account](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_sftp_account_create.htm&type=5&language=en_US).
3. [Connect the Personalization SFTP to Marketing Cloud for ETL Data Feeds](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_marketing_cloud_connect_sftp.htm&type=5&language=en_US).
4. To enable the Promotion [object catalog](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_object_custom.htm&type=5&language=en_US), complete these steps:
    1. In Marketing Cloud Personalization, click **Settings** | **Catalog and Profile Objects**.
    2. In the New Attribute section, you can create attributes based on your company's requirements.
    3. Enable the [Promotion](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_profile.htm&type=5&language=en_US) catalog object, and then save your changes.
5. [Activate the Promotion ETL](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_file_upload.htm&type=5&language=en_US).
    
    For more information about Promotion ETL, see [Promotion ETL Data Feed](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_promotion_data_feed.htm&type=5&language=en_US).
6. Enable grouping of Promotion records by record ID:
    1. Click **Gears** | **Gears**.
    2. Select **Common**, and then click **Configure**.
    3. Select **Sort Promotions Before Grouping**.
    4. Save your work.