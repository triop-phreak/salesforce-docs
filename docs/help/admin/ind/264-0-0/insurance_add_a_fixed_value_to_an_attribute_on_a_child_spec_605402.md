---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80cadab491ff69f5954c1e7c72033d8d20384d187b4da07a3c340b876cf16f97
title: Add a Fixed Value to an Attribute on a Child Spec
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_a_fixed_value_to_an_attribute_on_a_child_spec_605402.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_a_fixed_value_to_an_attribute_on_a_child_spec_605402.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 095703f61e277c117bc76bce291c6f482160cad5cd34fa7a8c178460670f393e
description: A fixed attribute value is a blank value or a preset value that users can't change.
products:
  - Insurance
release: "264"
---
# Add a Fixed Value to an Attribute on a Child Spec

A fixed attribute value is a blank value or a preset value that users can't change.

Before You Begin

Add the attribute to the child spec. See [Add Attributes to a Child Spec](https://help.salesforce.com/s/articleView?id=ind.insurance_add_attributes_to_a_child_spec_605346.htm&release=264.0.0&type=5 "Most child specs include at least one attribute. When you add attributes to a child spec, you also configure them with controls and values.").

1. Select the attribute and make sure **Is Configurable** is cleared.
2. Select a **Value Data Type**:
    
    - Currency
    - Percentage
    - Text
    - Number
    - Checkbox
    - Datetime
    - Date
3. To use a blank value for the attribute, leave the **Value** field blank. To preset a value, enter a **Value**, or for Datetime, enter a date in the left **Value** field and a time in the right field.