---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8affdd7f2eebd65395d9a09c1d5eeaa7360b58db5907c318b37f8c0a98134893
title: New and Changed Connect REST APIs in Salesforce Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_salesforce_pricing_new_changed_connect_rest_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_salesforce_pricing_new_changed_connect_rest_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d55676a351570e308c61c49f5c94165642681f1e0a18ea9ab4e326e236569209
description: Clone a pricing recipe along with its pricing recipe table mapping records, and optionally assign a different pricing usage subtype to the cloned pricing recipe. Streamline pricing recipe setup by retrieving valid pricing element types for a specific pricing usage subtype in a single API request, which reduces invalid configurations by returning only the elements supported by the selected context. Improve design-time governance and support multi-cloud operations by restricting context definitions and pricing procedures to vertical-specific options.
products:
  - Cross Cloud
release: "264"
---
# New and Changed Connect REST APIs in Salesforce Pricing

Clone a pricing recipe along with its pricing recipe table mapping records, and optionally assign a different pricing usage subtype to the cloned pricing recipe. Streamline pricing recipe setup by retrieving valid pricing element types for a specific pricing usage subtype in a single API request, which reduces invalid configurations by returning only the elements supported by the selected context. Improve design-time governance and support multi-cloud operations by restricting context definitions and pricing procedures to vertical-specific options.

## New Connect REST API Resources

Clone a pricing recipe with its pricing recipe table mapping records

Make a POST request to the new `/connect/core-pricing/revenue/pricing-recipe/clone` resource.

New request body: `Pricing Recipe Clone Input`

New response body: `Pricing Recipe Clone`

Get valid pricing elements for a pricing usage subtype

Make a GET request to the new `/connect/core-pricing/revenue/pricing-recipe/valid-elements` resource.

New response body: `Pricing Valid Elements`

## Changed Connect REST API Request Bodies

Procedure Plan Definitions

This request body has this new property.

- `subType`—Specifies the vertical or cloud-specific subclassification for the procedure plan definition.

Procedure Plan Evaluation By Object

This request body has this new property.

- `subType`—Specifies the vertical or cloud-specific subclassification for the procedure plan definition.

#### See Also

- [_Revenue Cloud Developer Guide_: Salesforce Pricing Business APIs](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/pricing_business_apis.htm)