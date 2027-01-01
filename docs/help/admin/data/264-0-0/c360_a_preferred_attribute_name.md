---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c023f92c4eeaa6f426667d4d446635b84947fdafd50fbe431d116fc9996a2aad
title: Set Output Name for Activation Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_preferred_attribute_name.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_preferred_attribute_name.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9dd06b42a45035ddd716ddbdb48407f44f60f6f1912084c9ea4000b3b7e098b
description: When you configure an activation in Data 360, you can customize the attribute names in your output file or stream. Custom attribute names help match the naming conventions required by your activation target. Use the output namefield ( preferred name) to define these values.
products:
  - Data 360
release: "264"
---
# Set Output Name for Activation Attributes

When you configure an activation in Data 360, you can customize the attribute names in your output file or stream. Custom attribute names help match the naming conventions required by your activation target. Use the output namefield ( preferred name) to define these values.

By default, the Output Name field shows the API name of the attribute with system prefixes and suffixes removed. To override the default API name, enter a custom preferred value in the Output Name field. Data 360 uses this value as the column header or field name in the activation output.

The output names must be unique across all attributes in the activation, including attributes from different data model objects (DMOs). Output names can contain only alphanumeric characters.

#### See Also

- [_Salesforce Help_: Create Activation for a Segment](https://help.salesforce.com/s/articleView?id=data.c360_a_add_activation_target.htm&release=264.0.0&type=5 "After you create a segment in Data 360, you can publish it to an activation target.")
- [_Salesforce Help_: Create a Marketing Cloud Activation Target](https://help.salesforce.com/s/articleView?id=data.c360_a_create_marketing_cloud_activation_target.htm&release=264.0.0&type=5 "To publish segments and batch data model objects (DMO) to Marketing Cloud Engagement business units, create an activation target in Data 360. Select whether Data 360 empties the data extension when an activation publishes zero records.")