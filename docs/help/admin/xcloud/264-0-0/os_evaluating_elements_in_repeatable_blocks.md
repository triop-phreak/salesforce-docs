---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0489e2686129209fc4310759c503e6659ecf66c0a7205294912fd18654bbcb0
title: Access to Data Within and Outside a Repeatable Block (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_evaluating_elements_in_repeatable_blocks.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_evaluating_elements_in_repeatable_blocks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b10eb8b4c55fdb6b5d788c741c4f045fc24c5be202ee96a8620b2049c34c3adc
description: For the managed package runtime, suppose you place an element in a repeatable block (a Block or an Edit Block) and you want to access data that is calculated in a different element. The method that you use to access the data depends on whether the element containing the data is within or outside the same repeatable block in the Omniscript. Review guidelines and examples for the Formula element and for the Select element, which is used to add a dependent picklist to an Omniscript.
products:
  - Omnistudio
release: "264"
---
# Access to Data Within and Outside a Repeatable Block (Managed Package)

For the managed package runtime, suppose you place an element in a repeatable block (a Block or an Edit Block) and you want to access data that is calculated in a different element. The method that you use to access the data depends on whether the element containing the data is within or outside the same repeatable block in the Omniscript. Review guidelines and examples for the Formula element and for the Select element, which is used to add a dependent picklist to an Omniscript.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

- **[Guidelines for Accessing Formula Element Data in Repeatable Blocks (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_evaluating_elements_in_repeatable_blocks_formula.htm&release=264.0.0&type=5)**  
    For the managed package runtime, when you use a Formula element within a repeatable block, review guidelines and examples for accessing data within or outside the same repeatable block.
- **[Guidelines for Accessing Select Element Data in Repeatable Blocks (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_evaluating_elements_in_repeatable_blocks_select.htm&release=264.0.0&type=5)**  
    For the managed package runtime, when you use a Select element within a repeatable block, review guidelines and examples for accessing data within or outside the same repeatable block. The Select element is used with Salesforce dependent picklists.

#### See Also

- [Block (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_block.htm&release=264.0.0&type=5 "For the managed package runtime, combine logical groups of elements in an Omniscript Step using a Block element.")
- [Edit Block (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_edit_block.htm&release=264.0.0&type=5 "For the managed package runtime, create, edit, and delete multiple Salesforce or external records on one page by using an Edit Block. For example, if you're collecting an Account's Contact information, you can add an Edit Block to your Omniscript to enable users to add a record for each Contact.")
- [Tie a Picklist to Salesforce (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_tie_a_picklist_to_salesforce.htm&release=264.0.0&type=5 "For the managed package runtime, using Vlocity Omniscript, you can dynamically populate a Select, Multi-Select, or Radio element with values from a picklist in your Salesforce org, or using a custom Apex class.")