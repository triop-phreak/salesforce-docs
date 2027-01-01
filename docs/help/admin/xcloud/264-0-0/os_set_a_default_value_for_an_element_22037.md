---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b36490695a8a4d1dfdc38296614342e918bb419097031eea483356103a1fec84
title: Set a Default Value for an Omniscript Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_set_a_default_value_for_an_element_22037.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_set_a_default_value_for_an_element_22037.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e30b2f3501f83c3dd9ee794f851d4f22470162bc77851f57a81fff0bc4a2b9cc
description: The Default Value property sets the JSON value of an element to a static value by default. The default value is overwritten if the element is prefilled from an Omnistudio Data Mapper or JSON response. The Default Value property is available for the Input elements (except Custom LWC, Disclosure, File, Image, and Password).
products:
  - Omnistudio
release: "264"
---
# Set a Default Value for an Omniscript Element

The Default Value property sets the JSON value of an element to a static value by default. The default value is overwritten if the element is prefilled from an Omnistudio Data Mapper or JSON response. The Default Value property is available for the Input elements (except Custom LWC, Disclosure, File, Image, and Password).

For more information on how to dynamically prefill values, see [Set Values in an Omniscript](https://help.salesforce.com/s/articleView?id=xcloud.os_set_values_in_an_omniscript_22132.htm&release=264.0.0&type=5 "Use the Set Values action to set element values in subsequent steps, rename JSON nodes, create dynamic values, and concatenate data. Set Values actions use merge fields to access JSON data in other Omniscript elements.").

Default Value fields in LWC Omniscripts accept merge field syntax. For more information, see [Access Omniscript Data JSON with Merge Fields](https://help.salesforce.com/s/articleView?id=xcloud.os_access_omniscript_data_json_with_merge_fields_22053.htm&release=264.0.0&type=5 "Enable Omniscript elements and element properties to access data JSON using merge fields. A merge field is a variable that references the value of a JSON node. For example, if a JSON node is \"FirstName\": \"John\", then the merge field %FirstName% returns John.").

1. From the element’s Properties panel, click the **Default Value** property.
2. Enter a literal value or a merge field.
    
    For a merge field, the value in the referenced field must already be present when the element is instantiated. The default value is set only when the element is instantiated for the first time.
    
    For elements such as Range and Number, the Default Value property only lets you enter a number. To enter a merge field, switch to the JSON editor.
    
    For Select, Multi-Select, and Range elements, select a default value while adding an option for users to select.
    
    The date picker lets the user choose a date that is +/- 100 years from the **Default Value** of a Date element.
    
    For example, to set the default value of a Date element to the value of a JSON node called `EffectiveDate`, enter the merge field %EffectiveDate% in the **Default Value** property.