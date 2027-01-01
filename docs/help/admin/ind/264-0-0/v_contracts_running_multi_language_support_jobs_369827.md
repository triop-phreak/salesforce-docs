---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be270f3e15b7c94d482f6e146332eebed4b13b8f28966aaedec337bbd00a6ed0
title: Running Multi-Language Support Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_running_multi_language_support_jobs_369827.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_running_multi_language_support_jobs_369827.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83ec0a4447f43f1dd65f82318cfe0447fd70a7ef0aa63098b0894e2b7f4a598b
description: You must run three Multi-Language Support jobs in a specific order.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Running Multi-Language Support Jobs

You must run three Multi-Language Support jobs in a specific order.

- Load Default Fields Configurations
    
    This job loads out of the box objects and fields configuration for multi-language support. However, this job does not remove any data added by users in Setting Up Multi-Language Fields. The product admin must run this job each time that there is a change to Multi-Language Field Setup.
- Create Cache Translation Data
    
    This job creates cache data for products and promotions to support search and sort in getProductList and getPromotionList. This job copies data from StringTranslation\_\_c and Product/Promotion objects and fills CachedProduct2Translation\_\_c and CachedPromotionTranslation\_\_c.
- Create Translation Job
    
    This job goes through all the configured objects and their fields, collects strings, and populates the StringTranslation Object for translation.
    
    Before starting this job, make sure you have the correct configuration for objects and fields as described in Setting Up Multi-Language Fields.

1. Click **All Tabs** or **App Launcher**.
2. Click **Vlocity CMT Administration**.
3. Click **Multi-Language Support Jobs**.
    
    ![The Multi-Language Support Jobs​ page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/resources-product/images/cmt_admin_process_objects.png)
4. Click **LOAD DEFAULT FIELDS CONFIGURATIONS** and click **Start**.
5. Click **CREATE CACHE TRANSLATION DATA** and click **Start**.
6. Click **CREATE TRANSLATION JOB** and click **Start**.