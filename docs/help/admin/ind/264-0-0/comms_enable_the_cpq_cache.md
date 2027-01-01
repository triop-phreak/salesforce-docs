---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50aefb7cc74760b2541dc43b16d121c88ea000726e88ff56da7190e0d42bc926
title: Enable the CPQ Cache
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_enable_the_cpq_cache.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_enable_the_cpq_cache.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ecb001e4fb045a3b9b89f650b679875eeb2c2bc9533798a9f8f2d50acc68ff85
description: The CPQ cache comes enabled as part of the managed package. However, if you need to enable the CPQ cache, you first create the CPQ cache partition.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Enable the CPQ Cache

The CPQ cache comes enabled as part of the managed package. However, if you need to enable the CPQ cache, you first create the CPQ cache partition.

See [Creating a Platform Cache Partition](https://help.salesforce.com/s/articleView?id=ind.comms_creating_a_platform_cache_partition.htm&release=264.0.0&type=5 "Your managed package comes with a platform cache partition and you can create a new one if needed.").

To enable the CPQ cache:

1. Go to the Vlocity CMT Administration tab and click **CPQ Configuration Setup**. To get to the Vlocity CMT Administration tab, click **App Launcher** or **All Tabs**, and then click **Vlocity CMT Administration**.
2. At the bottom of the CPQ Setup Configuration settings page, click **Add**.
    
    Two red fields appear.
    
    ![Two fields with red borders and no labels appear.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cpqsettings_redfields.jpg)
3. In the box on the left, enter
4. In the box on the right, enter True or true.
    
    ![In the left field is 'CacheEnabled'. In the right field is 'True'.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cpqconfiguration_cacheenabled.jpg)
5. Click **Save**.