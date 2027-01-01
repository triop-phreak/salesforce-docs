---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da759fe4e1c88dddf1379f5ea61b1459c6414cd36f090cffceed189fcc6e9033
title: Specify the State Model Cache Partition Name
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_specify_the_state_model_cache_partition_name_182611.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_specify_the_state_model_cache_partition_name_182611.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f10a1c3b158378b8f4336c970dafe3cbf7f74d639ed047c3040d5f1e15946245
description: The StateModelRulesCachePartition setting determines the name of the cache partition for State Model data. VlocityMetaData is typically used, but you can specify a different name.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Specify the State Model Cache Partition Name

The StateModelRulesCachePartition setting determines the name of the cache partition for State Model data. VlocityMetaData is typically used, but you can specify a different name.

1. Go to Setup.
    
    - In Lightning Experience, click the gear icon and select **Setup** from the menu.
    - In Salesforce Classic, click the user menu and select **Setup** from the menu.
2. In the Quick Find field, enter Custom Settings.
3. Click **Custom Settings**.
4. Click the letter **G** in the index across the top.
5. To the left of **General Settings**, click **Manage**.
6. If StateModelRulesCachePartition is not listed, click **New**, otherwise click **Edit**.
7. Set the **Name** to StateModelRulesCachePartition.
8. Set the **Value** to VlocityMetadata, or to another name if you want to use a different partition.
9. Click **Save**.

[Create the State Model Cache Partition and Allocate Space](https://help.salesforce.com/s/articleView?id=ind.os_create_the_state_model_cache_partition_and_allocate_space_182670.htm&release=264.0.0&type=5 "After specifying the State Model cache partition name, the next task is to create and allocate space in this partition.")