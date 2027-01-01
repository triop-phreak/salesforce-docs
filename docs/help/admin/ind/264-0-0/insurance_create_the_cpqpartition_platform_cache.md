---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acf61df1489a3f1ad21c1d01c5c975c3d103ce2fe61f917c08777a773aad2aa1
title: Create the CPQPartition Platform Cache
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_the_cpqpartition_platform_cache.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_the_cpqpartition_platform_cache.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5f6ddab0a10cece898c1b886c6cd2f66866ca52496187ec0f8ad2c2344f9af3
description: The Insurance managed package comes with a platform cache partition and you can create a new one if needed.
products:
  - Insurance
release: "264"
---
# Create the CPQPartition Platform Cache

The Insurance managed package comes with a platform cache partition and you can create a new one if needed.

1. From Setup, in the Quick Find box, enter Platform, and then select **Platform Cache**.
2. Click **New Platform Cache Partition**.
3. On the New Platform Cache Partition page, in the Detail section, enter these details:
    
     
    | Field | Value |
    | --- | --- |
    | Label | CPQPartition |
    | Name | CPQPartition |
4. In the Session Cache Allocation list, in the Organization box, enter a number between one and five. One is recommended.
5. In the Org Cache Allocation list, in the Organization box, enter a number between one and the maximum cache allowed on your org.
6. Save the new Platform Cache Partition.