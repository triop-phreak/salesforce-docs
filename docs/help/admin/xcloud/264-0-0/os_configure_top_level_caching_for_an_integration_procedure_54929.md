---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a9258664dd4fe23c1aa8c8bfff1dcae25b7c1e340dd8ed43a6a4da6652a49bd
title: Configure Top-Level Caching for an Integration Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configure_top_level_caching_for_an_integration_procedure_54929.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configure_top_level_caching_for_an_integration_procedure_54929.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be2168bd0809ab14409ef9404692197be2e31d7fd1c49f76cc7cb5d6a54cd40e
description: To configure top-level caching for an Integration Procedure, go to the Procedure Configuration and set the Salesforce Platform Cache Type and Time To Live In Minutes properties.
products:
  - Omnistudio
release: "264"
---
# Configure Top-Level Caching for an Integration Procedure

To configure top-level caching for an Integration Procedure, go to the Procedure Configuration and set the **Salesforce Platform Cache Type** and **Time To Live In Minutes** properties.

1. Go to the Integration Procedure configuration page.
2. In the Cache Configuration section, set the **Salesforce Platform Cache Type** to one of these:
    
    - Blank — For no caching
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
        
        Note
        
        Do not cache when working with confidential or regulated information unless security settings are enforced.
    - **Session Cache** — For data related to users and their login sessions
    - **Org Cache** — For all other types of data
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_important.png)
        
        Important
        
        Use Org Cache only for non-sensitive data.
    
    ![Under Cache Configuration, Salesforce Platform Cache Type is set to Org Cache, and Time to Live in Minutes is set to 5.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/platformcachetype.png)
    
    Behind this drop-down is the IsCacheable\_\_c picklist.
3. Specify a value for **Time To Live In Minutes**. This setting determines how long data remains in the cache. The minimum value is 5. Default and maximum values depend on the cache type:
    
    - **Session Cache** — The default value is 5. The maximum value is 480, equivalent to 8 hours. The cache is cleared when the user's session expires regardless of this value.
    - **Org Cache** — The default value is 1440, equivalent to 24 hours. The maximum value is 2880, equivalent to 48 hours.
    
    Top-level caching overrides Cache Block caching for the duration of the top-level **Time To Live In Minutes** value. Top-level and Cache Block data is cleared when the Integration Procedure is deactivated regardless of this value.
4. Click **Activate Version**. Top-level caching occurs only if the Integration Procedure is active.