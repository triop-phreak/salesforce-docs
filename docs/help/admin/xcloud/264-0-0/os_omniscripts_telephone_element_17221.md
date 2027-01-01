---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7478ff3c348c9cd9c9750da9b6d0f5c8bdc67d850ca628ae7250d0dd3507b1e
title: Omniscripts Telephone Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omniscripts_telephone_element_17221.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_telephone_element_17221.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2ff9bbb827bc4022afce1bd727951b9f967ac4d85bbd07782eb6ff7f5106616
description: Enable users to enter a phone number by adding a Telephone element to your Omniscript. Limit the length and format of the number the user can enter.
products:
  - Omnistudio
release: "264"
---
# Omniscripts Telephone Element

Enable users to enter a phone number by adding a Telephone element to your Omniscript. Limit the length and format of the number the user can enter.

In **Autocomplete Input**, update the allowable format by entering a custom pattern. In the designer for a managed package, enter the format in the **Mask** field.

The default is (999) 999-9999, which matches any US-based phone number. For more information about patterns, see **Pattern Mask** at [https://imask.js.org/guide.html#masked-pattern](https://imask.js.org/guide.html#masked-pattern).

- In **Minimum Length**, update the minimum number of characters the user must enter.
- In **Maximum length**, update the maximum number of characters the user can enter.

For **Validation Options** and other additional properties, see [Common Omniscript Element Properties](https://help.salesforce.com/s/articleView?id=xcloud.os_common_omniscript_element_properties_definitions__10687.htm&release=264.0.0&type=5 "Each Omniscript element has settings, some of which are unique to that element. Some settings are common among the elements, though some of these setting aren’t available in all elements. To edit these settings, use the Properties pane on the Designer.").