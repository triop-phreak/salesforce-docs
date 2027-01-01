---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9c739c88e93cdc23ff359d0f34709c070507b1f0d8798ca07e1b2a5224a28c7
title: Running Multilanguage Support Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_running_multilanguage_support_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_running_multilanguage_support_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2b4300a8876261a36ff684a8ad78919e9d3f18d54610630bfdfa79fcced1739
description: Multilanguage support for Vlocity Product Catalog enables CPQ to render information in various languages.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Running Multilanguage Support Jobs

Multilanguage support for Vlocity Product Catalog enables CPQ to render information in various languages.

To go to Vlocity CMT Multilanguage Support jobs:

1. Click the **All Tabs** button ![All Tabs button in Salesforce Classic.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_alltabsbutton.jpg), or click the App Launcher ![App Launcher button in Lightning Experience.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_applauncher.jpg) and then click the **Vlocity CME Admin** app.
2. Click **Vlocity CMT Administration**.
3. Under Admin Console, click **Multilanguage Support Jobs**.
4. Next to the Multilanguage Support job that you want to run, click **Start**.

- **[Create Translation Job](https://help.salesforce.com/s/articleView?id=ind.comms_create_translation_job.htm&release=264.0.0&type=5)**  
    This job deletes the layouts that the Install Default Vlocity Objects and Layouts job creates.
- **[Create Cache Translation Data](https://help.salesforce.com/s/articleView?id=ind.comms_create_cache_translation_data.htm&release=264.0.0&type=5)**  
    This job creates cache data for products and promotions to support search and sort in `getProductList` and `getPromotionList`. This job copies data from `StringTranslation__c` and Product/Promotion objects and fills `CachedProduct2Translation__c` and `CachedPromotionTranslation__c`
- **[Load Default Fields Configurations](https://help.salesforce.com/s/articleView?id=ind.comms_load_default_fields_configurations.htm&release=264.0.0&type=5)**  
    This job loads out of box object and field configurations for multilanguage support. However, this job does not remove any data you added.