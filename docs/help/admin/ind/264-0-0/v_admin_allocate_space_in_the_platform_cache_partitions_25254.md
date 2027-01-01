---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95998050b8156dbe35e18e06609be3f79dae0d5e477d2090fb9026d36b5e2fc1
title: Allocate Space in the Platform Cache Partitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_allocate_space_in_the_platform_cache_partitions_25254.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_allocate_space_in_the_platform_cache_partitions_25254.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a903908a52824f0bf7ad53a0f62facd93ef40fbb7a1b5dc020fdb8e2ddd35be1
description: If Platform Cache partitions that Vlocity features use, such as VlocityMetadata and VlocityAPIResponse, don't exist, you can create them. Even if they exist, you must allocate space in them to enable caching.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Allocate Space in the Platform Cache Partitions

If Platform Cache partitions that Vlocity features use, such as VlocityMetadata and VlocityAPIResponse, don't exist, you can create them. Even if they exist, you must allocate space in them to enable caching.

For more information about when to use the Platform Cache, see the [Get Started with Platform Cache](https://trailhead.salesforce.com/en/content/learn/modules/platform_cache/platform_cache_get_started) Salesforce Trailhead and [Platform Cache](https://developer.salesforce.com/docs/atlas.en-us.220.0.apexcode.meta/apexcode/apex_cache_namespace_overview.htm) in Salesforce Help.

The following steps use the VlocityMetadata partition as an example.

1. Go to Setup.
    
    - In Lightning Experience, click the gear icon and select **Setup** from the menu.
    - In Salesforce Classic, click the user menu and select **Setup** from the menu.
2. In the **Quick Find** box, enter Platform.
3. Click **Platform Cache**.
    
    ![The Platform Cache Partition page lists one partition, named VlocityMetadata.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/platformcachevlocitymetadata.png)
    
    If the **Allocated Capacity** is zero, you can click **Request Trial Capacity** for a temporary allocation, which your company can purchase later. Return to these steps when your administrator tells you this capacity has been allocated.
4. If you don't see VlocityMetadata in the list of partitions, click **New Platform Cache Partition** and enter VlocityMetadata as both the **Name** and **Label**.
    
    If you do see VlocityMetadata in the list of partitions, click VlocityMetadata and then click **Edit**.
5. Under Total Available, note the amounts for **Trial**, **Organization**, and **Total**.
    
    If the **Total** is zero, click **Cancel**, then click **Edit** for other partitions and reduce their allocations.
6. Under Org Cache Allocation, enter an amount between 2 and the corresponding total from the previous step in the **Trial** or **Organization** field.
    
    ![Under Org Cache Allocation, Trial is set to 2.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/spaceallocation.png)
7. Click **Save**.