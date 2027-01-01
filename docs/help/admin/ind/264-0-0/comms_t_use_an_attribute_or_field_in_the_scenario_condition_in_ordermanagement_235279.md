---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac1e75cfb339660e49c22082710b8fd2f3a978faee330077fc4bf25e4d24b69d
title: Use an Attribute or Field in the Scenario Condition in Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_use_an_attribute_or_field_in_the_scenario_condition_in_ordermanagement_235279.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_use_an_attribute_or_field_in_the_scenario_condition_in_ordermanagement_235279.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb1a1d56248f9aab4ef4c5079e14b71c44e39d0666c133eb65a8cddc8ccda53f
description: In Order Management Plus, you can use complex expressions for initiating an orchestration plan through an orchestration scenario by using a field or attribute.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Use an Attribute or Field in the Scenario Condition in Order Management

In Order Management Plus, you can use complex expressions for initiating an orchestration plan through an orchestration scenario by using a field or attribute.

This enables fine-grained tuning of the scenarios and thus the presence of the orchestration plan swimlanes on the generated orchestration plan. For example, you can specify a negative condition to filter out a plan when a value matches. This is useful in a scenario where a Disconnect action at the product level needs to be filtered out if the entire bundle is disconnected.

For more information, see [When to Use Attributes vs. Fields](https://help.salesforce.com/s/articleview?id=ind.comms_attributes_vs__fields.htm) .

1. Click the Orchestration Scenarios tab and select an orchestration scenario
2. Scroll down to Conditions and click Add New Condition
3. Click Source Type and select one of the following:
    
    - Attribute: When you select a product, the attributes for that product appear when you search the Source Attribute/Field
    - Field-OrderItem: Fields that appear on the source order item
    - Field-FRLine: Fields that appear on the fulfillment request line item
4. Select an operator
5. Enter a value
6. Click Save