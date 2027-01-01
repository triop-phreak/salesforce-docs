---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1bdb16d81d267adb40ec086d851e655ce85da174c7bdafa280b6b09ee21cfa46
title: Creating a Platform Cache Partition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_creating_a_platform_cache_partition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_creating_a_platform_cache_partition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66604793d328420a3609cd102128325a0faf6413889e7120779b784f5911ce3c
description: Your managed package comes with a platform cache partition and you can create a new one if needed.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Creating a Platform Cache Partition

Your managed package comes with a platform cache partition and you can create a new one if needed.

To create a platform cache partition:

1. From Setup, in the **Quick Find** box, enter Platform.
2. Click **Platform Cache**.
    
    ![The Platform Cache Partition page lists a partition named DefaultCachePartition.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_platformcachepartition_nocpq.jpg)
3. Click **New Platform Cache Partition**.
4. On the **New Platform Cache Partition** page, in the **Detail** section, enter the following information:
    
    - **Label** is CPQPartition.
    - **Name** is CPQPartition.
5. In the **Org Cache Allocation** list, in the **Organization** box, enter a number between one and the maximum cache allowed on your org.
    
    Org cache stores the query results for context mappings and dimensions, including changes made by CacheQueryStore. The Org Cache also contains rules information
6. In the **Session Cache Allocation** list, in the **Organization** box enter one of the following values:
    
    - Session Cache is no longer used for aggregate context mappings after CME Summer ’19.
    - For CME Fall ’19 and later, use a session cache value of 1.
7. Click **Save**.