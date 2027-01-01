---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6e8d6a2c4d00bd50c2fff6da38860b0ce8a5261e928f1f0582762cfa8f2cfa0
title: Create a Calculation Matrix for Cost and Margin
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_a_calculation_matrix_for_cost_and_margin.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_a_calculation_matrix_for_cost_and_margin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 898f6f6a409929365114123d353025987f1cc8976764a5123a3f9771e0c77a05
description: After you have identified the product to which you want to associate a margin range, create a calculation matrix. Specify the input data and make it a unique record (unique row). Identify and specify the lower and upper bounds of the margin range. Set up margin ranges using calculation procedures. Define margin ranges in the Calculation Matrix.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a Calculation Matrix for Cost and Margin

After you have identified the product to which you want to associate a margin range, create a calculation matrix. Specify the input data and make it a unique record (unique row). Identify and specify the lower and upper bounds of the margin range. Set up margin ranges using calculation procedures. Define margin ranges in the Calculation Matrix.

As an example, product code and quantity are used to specify the uniqueness to determine the lower and upper bounds. Customers can define their unique lower and upper bound values.

For more information about calculation matrices, see Calculation Matrices.

You must define the following output columns in the calculation matrix with a datatype of percentage. These output columns are expected by the MarginRangeLoader implementation interface. Make sure to use the following names.

- One Time Margin Lower Bound
- One Time Margin Upper Bound
- Recurring Margin Lower Bound
- Recurring Margin Upper Bound

If you also enabled usage pricing, you must define additional output columns with a datatype of percentage and the following names.

- Usage Margin Lower Bound
- Usage Margin Upper Bound

![Active pricing Matrix](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/calc_matrix.png)

If you are using usage pricing, see [Attribute-Based Pricing with Usage Pricing and Cost and Margin](https://help.salesforce.com/s/articleView?id=ind.comms_attribute_based_pricing_with_usage_pricing_and_cost_and_margin.htm&release=264.0.0&type=5 "A calculation matrix for attribute-based pricing can be expanded to handle usage pricing, cost and margin, or both. You must also update the PricingPlanHelper Apex class and the Pricing Plan.").