---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a9a751d2d3b0e5f6efaf9c2c60cede7575b0276d2739eb5ec0abb125e3845f4
title: Parameters in Tableau Semantics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_param.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_param.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 482662706e33d6f6004c4e33b431e96baa7bb1a9fe2b327f6424493edfdcf673
description: A parameter is a variable, such as a number, date, or string, that can replace a constant value in a calculated field and can be used in other functions, such as filtering.
products:
  - Data 360
release: "264"
---
# Parameters in Tableau Semantics

A parameter is a variable, such as a number, date, or string, that can replace a constant value in a calculated field and can be used in other functions, such as filtering.

**Use Case**: Create a calculated field that returns True if sales are greater than $500,000. You can replace the constant value of 500,000 in the formula with a parameter. Then, using the parameter control, you can dynamically change the threshold in your calculation.

- **[Create a Parameter](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_param_create.htm&release=264.0.0&type=5)**  
    You can create a new parameter directly from your semantic model.
- **[Edit a Parameter](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_param_edit.htm&release=264.0.0&type=5)**  
    You can edit any parameter in your semantic model.
- **[Delete a Parameter](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_param_delete.htm&release=264.0.0&type=5)**  
    You can delete any parameter from your semantic model.
- **[Use Parameters in Calculated Fields](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_param_use_in_calc_field.htm&release=264.0.0&type=5)**  
    You can use parameters within the formula field when creating and editing calculated fields. You can either insert the parameter or when creating the formula use auto-suggestion. The formula automatically includes parameters when suggesting fields.