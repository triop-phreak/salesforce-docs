---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc027d45ef9b1e31e046c6bc44507ffe0f29d915ac5c23780294364b6906b279
title: Create a Formula or Aggregate in an Omniscript (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_formula_or_aggregate_in_an_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_formula_or_aggregate_in_an_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b3631ed6d6e64cb2521edf790a226d9b413500fcd75c5147f6d1d04105ff523
description: For the managed package runtime, run functions against element data with the Formula and Aggregate elements.
products:
  - Omnistudio
release: "264"
---
# Create a Formula or Aggregate in an Omniscript (Managed Package)

For the managed package runtime, run functions against element data with the Formula and Aggregate elements.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

The elements behave similarly in an Omniscript. However, the Aggregate element should be used for aggregation purposes, such as averaging or summing elements. Formula elements can use both [Supported Formula Operators](https://help.salesforce.com/s/articleView?id=xcloud.os_supported_formula_operators.htm&release=264.0.0&type=5 "For the managed package runtime, formula fields in Omniscript support the following operators:") and [Omniscript Functions](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_functions.htm&release=264.0.0&type=5 "For the managed package runtime, you can add functions to the Aggregate and Formula elements in Omniscripts.") . For example, you may want to determine a contract end date by adding 365 days to a date element. You could do this by using the example formula below:

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

example

DATE(YEAR(%DateElement%), MONTH(%DateElement%), DAYOFMONTH(%DateElement%) +365)

If you would like to set a date one week from today's date, you could do so by using the example formula below:

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

example

DATE(YEAR(TODAY()), MONTH(TODAY()), DAYOFMONTH(TODAY()) +7)

The instructions below explain how to add and configure Formula or Aggregate element to your Omniscript.

1. From the Omniscript Designer, drag a Formula or Aggregate element onto the script structure.
2. You can add [Omniscript Functions](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_functions.htm&release=264.0.0&type=5 "For the managed package runtime, you can add functions to the Aggregate and Formula elements in Omniscripts.") by clicking on the function name; the function will pre-populate in the Expression section. Add the Omniscript elements inside of the function using merge field notation by enclosing the element in percentage (%) signs.
3. If you plan to use this element in a repeatable block, see [Evaluate Elements in Repeatable Blocks](https://help.salesforce.com/s/articleView?id=xcloud.os_evaluating_elements_in_repeatable_blocks.htm&release=264.0.0&type=5 "For the managed package runtime, suppose you place an element in a repeatable block (a Block or an Edit Block) and you want to access data that is calculated in a different element. The method that you use to access the data depends on whether the element containing the data is within or outside the same repeatable block in the Omniscript. Review guidelines and examples for the Formula element and for the Select element, which is used to add a dependent picklist to an Omniscript.").
4. If you are using a Formula element, you can continue to build the formula using [Supported Formula Operators](https://help.salesforce.com/s/articleView?id=xcloud.os_supported_formula_operators.htm&release=264.0.0&type=5 "For the managed package runtime, formula fields in Omniscript support the following operators:") in the Expression text box.
5. If the element should not appear on the script UI, Click **Hide**.
6. You can also create additional elements that depend on the results of the Formula. For example, the step shown in the image below appears when the Total Income formula is less than 1,000. For more information, see [Create Dynamic Forms Using the Conditional View Property](https://help.salesforce.com/s/articleView?id=xcloud.os_conditionally_display_elements_using_the_conditional_view_property.htm&release=264.0.0&type=5 "For the managed package runtime, every step, block, or element supports at least one Conditional View. Conditional Views allow you to hide the element or the group of elements contained in a block or step based on certain conditions. Elements contain up to three conditional view options depending on the type of element. For example, an Action outside of a Step doesn’t have a Read-Only option since the action isn’t visible.") and [Display Messaging in Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_display_messages_in_omniscripts.htm&release=264.0.0&type=5 "For the managed package runtime, display comments, requirements, and success and warning messaging depending on whether the validate expression returns True or False. Configure the Messaging element after creating an element, such as a formula or aggregate, to display validation messages in the OmniScript. Merge fields are supported in messages.").
7. You can test the Formula or Aggregate by clicking the Preview link.