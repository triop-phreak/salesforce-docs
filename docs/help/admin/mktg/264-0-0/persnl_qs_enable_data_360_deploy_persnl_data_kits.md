---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a12c1b49d37c8b4606432bae33e2c0d18e6f6eda6ac0abeabe7a22704164f182
title: Enable Data 360 and Deploy Personalization Data Kits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_qs_enable_data_360_deploy_persnl_data_kits.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_qs_enable_data_360_deploy_persnl_data_kits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd576a4183cb6efa6e90b7d207587df060566973fdd526fe1075fcfd3ca97f29
description: Turn on Data 360 and deploy data kits to provide the unified data and necessary infrastructure to power the core capabilities of Salesforce Personalization.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Enable Data 360 and Deploy Personalization Data Kits

Turn on Data 360 and deploy data kits to provide the unified data and necessary infrastructure to power the core capabilities of Salesforce Personalization.

## Enable Data 360

1. In the App Launcher, search for and select **Data Cloud**.
2. Click ![the Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/resources-global/_corporate/images/gear.png) to access Data Cloud Setup and enable it.
    
    A Data Cloud Architect is required to complete this process.

## Install and Deploy Personalization Data Kits

1. In the org containing your Personalization install, click **Setup** and select **Personalization Setup**.
2. Under Personalization Setup Options, click the **Foundational Setup** tab.
3. In the Deploy Foundational Data section, click **Select Data Space**.
4. Select a data space that you want to deploy foundational data to and click **Deploy**.

#### See Also

- [Data Graph Configuration for Objective-Based Recommenders](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_obj_based_recommender_data_graphs.htm&release=264.0.0&type=5 "Supplement your Data 360 data graph setup with the required fields to leverage the Maximize Revenue or Maximize Clicks objective-based recommenders. These recommenders require certain object and field configurations in both their profile and item data graphs.")
- [_Salesforce Help:_ Getting Started with Marketing Cloud Next Setup](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_overview.htm&language=en_US)