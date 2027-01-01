---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb3937c272496db09b73360e740c756b5e9d15db82d6f61d798e465dbbabd065
title: Configure Top-Level Caching for an Integration Procedure (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configure_top_level_caching_for_an_integration_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configure_top_level_caching_for_an_integration_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c35de06ffe4ce94bac75acc9f6d055cf218d0d33aa24962dd48b27bb2860a517
description: For the managed package runtime, to configure top-level caching for an Integration Procedure, go to the Procedure Configuration and set the Salesforce Platform Cache Type and Time To Live In Minutes properties.
products:
  - Omnistudio
release: "264"
---
# Configure Top-Level Caching for an Integration Procedure (Managed Package)

For the managed package runtime, to configure top-level caching for an Integration Procedure, go to the Procedure Configuration and set the **Salesforce Platform Cache Type** and **Time To Live In Minutes** properties.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to the Procedure Configuration.
2. In the Cache Configuration section, set the **Salesforce Platform Cache Type** to one of the following:
    
    - Blank — For no caching
    - **Session Cache** — For data related to users and their login sessions
    - **Org Cache** — For all other types of data
    
    ![Under Cache Configuration, Salesforce Platform Cache Type is set to Org Cache, and Time to Live in Minutes is set to 5.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/platformcachetype.png)
    
    Behind this drop-down is the IsCacheable\_\_c picklist.
3. Specify a value for **Time To Live In Minutes**. This setting determines how long data remains in the cache. The minimum value is 5. Default and maximum values depend on the cache type:
    
    - **Session Cache** — The default value is 5. The maximum value is 480, equivalent to 8 hours. The cache is cleared when the user's session expires regardless of this value.
    - **Org Cache** — The default value is 1440, equivalent to 24 hours. The maximum value is 2880, equivalent to 48 hours.
    
    Top-level caching overrides Cache Block caching for the duration of the top-level **Time To Live In Minutes** value. Top-level and Cache Block data is cleared when the Integration Procedure is deactivated regardless of this value.
4. Click **Activate Version**. Top-level caching occurs only if the Integration Procedure is active.