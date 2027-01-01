---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c845583bfc1aa833ed379febbca16d5c1c0c34b33e849f048129607047265d6f
title: Group Elements in a Block on a Flexcard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_group_elements_inside_a_block_on_a_flexcard_28595.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_group_elements_inside_a_block_on_a_flexcard_28595.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 682cc5d3f201f680ade85ec027d6e3b4ab8bd1b0ea00b630659851af28b4119f
description: Combine logical groups of elements in a collapsible container by using the block element. For example, group an account's basic information in one block, and group the account's contact information in another.
products:
  - Omnistudio
release: "264"
---
# Group Elements in a Block on a Flexcard

Combine logical groups of elements in a collapsible container by using the block element. For example, group an account's basic information in one block, and group the account's contact information in another.

1. From the App Launcher, find and select **Flexcards**.
2. Expand a Flexcard and select a version.
3. If needed, deactivate the Flexcard for editing the Flexcard.
4. From the elements panel, drag the **Block** element to the canvas.
5. Enter information as needed.
    
    The **Label** field supports concatenated strings, including a combination of plain text and supported merge fields, such as Update {AccountName}.
6. Drag existing elements from the canvas or elements from elements panel into the block element.
    
    When you add an element, Omnistudio prefixes the element name with Block, which you can change as needed.
    
    For the block element, the **Preload Conditional Component** is enabled by default to ensure that all elements within the block load correctly.