---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9e434300ea010614b32f0e26e7420f8462b57049559043e6cad009cd19172d7
title: Creating a Calculation Procedure for Cost and Margin
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_creating_a_calculation_procedure_for_cost_and_margin.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_creating_a_calculation_procedure_for_cost_and_margin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a246a07e9afe81d623c5b0bd56e1d1c0ab911753c38d73579935d11718a25edc
description: The calculation procedure calls the associated calculation matrix to find the margin range for the product and then returns the output from the matrix to the pricing service. If a line item in the cart is outside the upper and lower bounds of the margin range, the Industries CPQ Cart reports an error to the user. For example, if you defined a margin range that cannot be lower than 5%, the Industries CPQ Cart shows an error if the range is 4% for that line item.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Creating a Calculation Procedure for Cost and Margin

The calculation procedure calls the associated calculation matrix to find the margin range for the product and then returns the output from the matrix to the pricing service. If a line item in the cart is outside the upper and lower bounds of the margin range, the Industries CPQ Cart reports an error to the user. For example, if you defined a margin range that cannot be lower than 5%, the Industries CPQ Cart shows an error if the range is 4% for that line item.

For more information about calculation procedures, see

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

For a list of the pricing variables for cost and margins, see [Pricing Variables for Cost and Margins](https://help.salesforce.com/s/articleView?id=ind.comms_pricing_variables_for_cost_and_margins.htm&release=264.0.0&type=5 "Pricing variables are available out-of-the-box. This is required to create a calculation procedure for cost and margin and is part of defining and validating margin ranges.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

If a line item contains a product that does not match the matrix, the pricing service will continue to the next step of the pricing plan.

1. Create a calculation procedure as shown in the following screen. Specify the Record Type to be Declarative.
    
    ![Calculation Procedure](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/output_variables.png)
2. If you also enabled usage pricing, add Usage Margin Lower Bound and Usage Margin Upper Bound variables.
3. Associate the procedure with the Extract Data Mapper bundle you created.
4. Use the Calculation Matrix lookup to associate the calculation steps with the matrix you created. Be sure to check the "Include in Calculation Output" option. Output variables are required.
5. Enable the calculation procedure and make sure it has the highest priority.