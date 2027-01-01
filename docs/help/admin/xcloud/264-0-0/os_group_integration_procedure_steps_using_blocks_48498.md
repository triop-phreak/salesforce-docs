---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb791023abd38808ebb94665f1675548d74a8f0b5517bbf2997ca764770214fd
title: Integration Procedure Blocks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_group_integration_procedure_steps_using_blocks_48498.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_group_integration_procedure_steps_using_blocks_48498.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5938a2fdec9e6875b56c6925befd210c326494d7bdc98a534d1cb1a02287de22
description: In an Omnistudio Integration Procedure, you can run a group of related steps as a unit inside a block to execute them conditionally, cache them, repeat them for each item in a list, or return an error if they fail.
products:
  - Omnistudio
release: "264"
---
# Integration Procedure Blocks

In an Omnistudio Integration Procedure, you can run a group of related steps as a unit inside a block to execute them conditionally, cache them, repeat them for each item in a list, or return an error if they fail.

All blocks have one property in common, which is the Execution Conditional Formula. If this formula evaluates to true or is not defined, the block is executed. If it evaluates to false, the block is skipped.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note

You can nest blocks within other blocks. For example, you can nest a Loop Block within a Try-Catch Block or a Cache Block.

- **[Cache Block](https://help.salesforce.com/s/articleView?id=xcloud.os_cache_block.htm&release=264.0.0&type=5)**  
    Using a cache to store frequently accessed, infrequently updated data saves round trips to the database and improves performance. Use Cache Blocks if some parts of the Integration Procedure update data and therefore shouldn't be cached, or if different cached data should expire at different times.
- **[Conditional Block](https://help.salesforce.com/s/articleView?id=xcloud.os_conditional_block.htm&release=264.0.0&type=5)**  
    Use a Conditional Block to group actions and blocks behind a formula without performing a loop or merging a list. The Conditional Block’s only job is to control the Integration Procedure flow. A Conditional Block executes in its entirety if an expression is true, executes one of a set of mutually exclusive conditions defined in the steps it contains, or both.
- **[Loop Block](https://help.salesforce.com/s/articleView?id=xcloud.os_loop_block_properties_49255.htm&release=264.0.0&type=5)**  
    A Loop Block iterates over the items in a data array, enabling the Actions within it to repeat for each item. The array input to the Loop Block is processed so that each iteration receives only one item in the array.
- **[Try-Catch Block](https://help.salesforce.com/s/articleView?id=xcloud.os_try_catch_block.htm&release=264.0.0&type=5)**  
    A Try-Catch Block lets you "try" running the steps inside it and then "catch" the error if a step fails.