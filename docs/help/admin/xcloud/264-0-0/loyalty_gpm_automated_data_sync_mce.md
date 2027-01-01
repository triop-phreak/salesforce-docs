---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1123dcb269db8d69fcbe4eaf1ed2165850be0af0084ff72a26f3da3cfde97e6c
title: Automate Promotions Data Sync in Marketing Cloud Engagement for Loyalty Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_gpm_automated_data_sync_mce.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_gpm_automated_data_sync_mce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f02f1a13a3a41525362b238b3059e050ae99845d801313b6025a767ff0e8eb2d
description: Global Promotions Management relies on the Marketing Cloud Connect managed package to send data from the Global Promotions Management org to a Marketing Cloud Engagement instance. The marketing journeys that are created in the connected Engagement org for activated promotions use the Global Promotions Management data to send out promotion launch emails. So install and set up Marketing Cloud Connect in the Global Promotions Management org and in the connected Engagement instance. After setting up Marketing Cloud Connect, create Synchronized Data Sources for Global Promotions Management objects in the Engagement instance.
products:
  - Loyalty Management
release: "264"
---
# Automate Promotions Data Sync in Marketing Cloud Engagement for Loyalty Management

Global Promotions Management relies on the Marketing Cloud Connect managed package to send data from the Global Promotions Management org to a Marketing Cloud Engagement instance. The marketing journeys that are created in the connected Engagement org for activated promotions use the Global Promotions Management data to send out promotion launch emails. So install and set up Marketing Cloud Connect in the Global Promotions Management org and in the connected Engagement instance. After setting up Marketing Cloud Connect, create Synchronized Data Sources for Global Promotions Management objects in the Engagement instance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

When you set up Marketing Cloud Connect managed package to use Global Promotions Management, you must perform some additional steps.

1. [Install and set up Marketing Cloud Connect package](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_mc_data_sync_package.htm&language=en_US&type=5).
2. [Create a permission set to provide Marketing Cloud Connect API users access to Global Promotions Management](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_mc_data_sync_object_permission.htm&language=en_US&type=5).
3. Edit the custom permission set to provide access to these Loyalty Management objects.
    
    - Game Definition
    - Internal Organization Unit
    - Loyalty Program
    - Loyalty Program Currency
    - Loyalty Program Member
    - Loyalty Tier
    - Loyalty Tier Group
4. [Create synchronized data sources to access Global Promotions Management Data in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_mc_data_sync_extension.htm&language=en_US&type=5).
5. In addition to the Global Promotions Management objects, create synchronized data sources for these Loyalty Management objects.
    
    - Internal Organization Unit
    - Loyalty Program
    - Loyalty Program Currency
    - Loyalty Program Member
    - Loyalty Tier
    - Loyalty Tier Group