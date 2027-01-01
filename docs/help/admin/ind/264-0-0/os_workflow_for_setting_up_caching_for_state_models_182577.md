---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e71659fc53301909b12dbb3ac4459ea1a8bf8d1ad09664ada0482235dfee355d
title: Workflow for Setting Up Caching for State Models
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_workflow_for_setting_up_caching_for_state_models_182577.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_setting_up_caching_for_state_models_182577.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e9dbe99694da073270e79ab6ac795b532d2031ba816fd3a50d7676bb76c2f69
description: Using the Salesforce Platform Cache to store frequently accessed, infrequently updated data saves round trips to the database and improves performance.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Workflow for Setting Up Caching for State Models

Using the Salesforce Platform Cache to store frequently accessed, infrequently updated data saves round trips to the database and improves performance.

In Spring '20 and later releases, you can set up caching for State Models. The following data is cached for all State Models:

- Vlocity State Model Versions
- Vlocity States
- Vlocity State Transitions
- Vlocity State Transition Rules
- Vlocity Actions

To be stored in the Platform Cache, data in a Vlocity State Model Version must not exceed 1MB.

To set up caching for State Models:

1. [Specify the State Model Cache Partition Name](https://help.salesforce.com/s/articleView?id=ind.os_specify_the_state_model_cache_partition_name_182611.htm&release=264.0.0&type=5 "The StateModelRulesCachePartition setting determines the name of the cache partition for State Model data. VlocityMetaData is typically used, but you can specify a different name.").
2. [Create the State Model Cache Partition and Allocate Space](https://help.salesforce.com/s/articleView?id=ind.os_create_the_state_model_cache_partition_and_allocate_space_182670.htm&release=264.0.0&type=5 "After specifying the State Model cache partition name, the next task is to create and allocate space in this partition.").

- **[Specify the State Model Cache Partition Name](https://help.salesforce.com/s/articleView?id=ind.os_specify_the_state_model_cache_partition_name_182611.htm&release=264.0.0&type=5)**  
    The StateModelRulesCachePartition setting determines the name of the cache partition for State Model data. VlocityMetaData is typically used, but you can specify a different name.
- **[Create the State Model Cache Partition and Allocate Space](https://help.salesforce.com/s/articleView?id=ind.os_create_the_state_model_cache_partition_and_allocate_space_182670.htm&release=264.0.0&type=5)**  
    After specifying the State Model cache partition name, the next task is to create and allocate space in this partition.