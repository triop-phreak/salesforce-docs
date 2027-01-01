---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fec3f66f148a92839eae2aaf38ebcfc42abf662818abcd1221decd8c9f8eca92
title: When to Use Omniscript Edit Blocks and Blocks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/when_to_use_edit_blocks_and_blocks.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.when_to_use_edit_blocks_and_blocks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce7d8ecc71f04c84c699da5795c0d43f3ea04206d26658f9236699391a6db5eb
description: To decide when to use edit blocks and blocks, check if you need to limit repeating the block, directly modify sObjects, show fields when the block is collapsed, display the block in different layouts, or use the custom LWC element.
products:
  - Omnistudio
release: "264"
---
# When to Use Omniscript Edit Blocks and Blocks

To decide when to use edit blocks and blocks, check if you need to limit repeating the block, directly modify sObjects, show fields when the block is collapsed, display the block in different layouts, or use the custom LWC element.

Omnistudio offers a few block types that meet different needs based on the data that must be grouped together. Edit blocks and blocks are two such types that offer the flexibility you need to structure information in an Omniscript. They both group sets of fields or records and can repeat for however many records there are. They both support extensions to standard Omniscript elements.

Here are some key considerations based on various features and their availability or behavior in each block.

## Limit Records

Blocks have a parameter that allows you to limit how many repeats you can have of that block. Edit blocks don’t have this capability. However, you can enforce this capability with messaging, formulas, and set errors elements with either block type.

## Link to SObjects

Edit blocks allow you to link the recordset directly to an SObject, allowing you to directly modify data in that object while using the edit block. Blocks don't have this capability.

## Fields Shown on Collapse

Edit blocks allow you to have different modes of how the record looks in a collapsed mode and allows you to choose fields to display when collapsed. Blocks don't show any fields when collapsed, only its label.

## LWC Modes

Edit blocks have various LWC modes that can be used to change the look and feel of the cards. For instance, use the Cards mode to show information in a square-shaped card and the LongCards mode to show it in a rectangular card. Learn more about modes in the LWC Modes section in [Configure an Edit Block in Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_an_edit_block_14284.htm&release=264.0.0&type=5 "Edit Blocks enable a user to add and edit multiple entries in a single array. For example, you can use an Edit Block to list and edit an Account's list of Contacts. Edit Blocks are repeatable blocks by default. Prefilling repeatable blocks with data is possible using an array format.").