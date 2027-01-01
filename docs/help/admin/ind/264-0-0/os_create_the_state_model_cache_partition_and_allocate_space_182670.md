---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f547f77889a1421edfd86ba7cd94c8c3ad24123908d11da034e5f1343d4bae2
title: Create the State Model Cache Partition and Allocate Space
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_create_the_state_model_cache_partition_and_allocate_space_182670.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_create_the_state_model_cache_partition_and_allocate_space_182670.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ce7f353061f4d603189a9a1953950d7aa1a8f91b88f7d661b4495bf1ef4bca8
description: After specifying the State Model cache partition name, the next task is to create and allocate space in this partition.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create the State Model Cache Partition and Allocate Space

After specifying the State Model cache partition name, the next task is to create and allocate space in this partition.

1. Go to Setup.
    
    - In Lightning Experience, click the gear icon and select **Setup** from the menu.
    - In Salesforce Classic, click the user menu and select **Setup** from the menu.
2. In the **Quick Find** box, enter Platform.
3. Click **Platform Cache**.
    
    If the **Allocated Capacity** is zero, you can click **Request Trial Capacity** for a temporary allocation, which your company can purchase later. Return to these steps when your administrator tells you this capacity has been allocated.
4. If you don't see VlocityMetadata in the list of partitions, click **New Platform Cache Partition** and enter VlocityMetadata as both the **Name** and **Label**.
    
    If you do see VlocityMetadata in the list of partitions, click VlocityMetadata and then click **Edit**.
    
    If you specified a different partition name in the StateModelRulesCachePartition setting, use that partition name instead of VlocityMetadata.
5. Under Total Available, note the amounts for **Trial**, **Organization**, and **Total**.
    
    If the **Total** is zero, click **Cancel**, then click **Edit** for other partitions and reduce their allocations.
6. Under Org Cache Allocation, enter an amount between 2 and the corresponding total from the previous step in the **Trial** or **Organization** field.
7. Click **Save**.