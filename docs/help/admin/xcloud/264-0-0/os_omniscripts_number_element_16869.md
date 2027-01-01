---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 255373ac9675860020fe7fd8e150e31eed498b903cc2ef7400bf903be7e02588
title: Omniscripts Number Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omniscripts_number_element_16869.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_number_element_16869.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f30f1aea5d73c153361fcb387cac75c77a052f42421776b9adadd07eb8dde17c
description: Enable users to enter a number by adding the Number element to your Omniscript. Limit what the user can enter by setting a mask.
products:
  - Omnistudio
release: "264"
---
# Omniscripts Number Element

Enable users to enter a number by adding the Number element to your Omniscript. Limit what the user can enter by setting a mask.

In **Mask**, set the allowable format the user can enter.

The # symbol and the integers 1-9 represent a digit in the field. You can separate the integers by using commas and a single decimal. The decimal is only applied if a user enters it into the field. For example, the mask ###,###.## transforms an input of 123456.78 into 123,456.78.

Enter a + or - symbol to return a positive or negative integer. A + or - symbol in the Mask property is ignored.

See [JavaScript Number Formatter](https://mottie.github.io/javascript-number-formatter/).

For **Validation Options** and other additional properties, see [Common Omniscript Element Properties](https://help.salesforce.com/s/articleView?id=xcloud.os_common_omniscript_element_properties_definitions__10687.htm&release=264.0.0&type=5 "Each Omniscript element has settings, some of which are unique to that element. Some settings are common among the elements, though some of these setting aren’t available in all elements. To edit these settings, use the Properties pane on the Designer.").