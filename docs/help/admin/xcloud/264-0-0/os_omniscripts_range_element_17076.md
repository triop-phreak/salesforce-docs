---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6196a0dccacb1163633458dc8c7640fa8f3b771e43cc9f228a64d5c6420cdb99
title: Omniscripts Range Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omniscripts_range_element_17076.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_range_element_17076.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1cca0a9a8b027b0174b88c338fe16094e8071662068e09962e2e349fd7378747
description: Enables users to select a number from a specified range by adding the Range element to your Omniscript. Specify the increment values and use static values to define the minimum and maximum values for the range.
products:
  - Omnistudio
release: "264"
---
# Omniscripts Range Element

Enables users to select a number from a specified range by adding the Range element to your Omniscript. Specify the increment values and use static values to define the minimum and maximum values for the range.

In **Step**, enter an increment value of the input range. For example, enter 2 so the user can select 2, 4, 6, 8, and 10 from a range of 2 to 10, or 4.5, 6.5, 8.5, and 10.5 from a range of 4.5 to 10.5. Default Step is 1.

To create a selectable range configure the following properties:

- **Minimum Value**: Sets the lowest selectable number in the range.
- **Maximum Value**: Sets the highest selectable number in the range.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note Both fields accept static values. Acceptable static values include whole, negative, and decimal numbers, such as 1, -5, and .5.

For additional properties, see [Common Omniscript Element Properties](https://help.salesforce.com/s/articleView?id=xcloud.os_common_omniscript_element_properties_definitions__10687.htm&release=264.0.0&type=5 "Each Omniscript element has settings, some of which are unique to that element. Some settings are common among the elements, though some of these setting aren’t available in all elements. To edit these settings, use the Properties pane on the Designer.").