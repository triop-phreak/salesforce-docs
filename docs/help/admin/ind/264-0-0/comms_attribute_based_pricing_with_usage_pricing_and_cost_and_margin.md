---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb84f9f9b4036a760f88d49c8846da9c86866747cb5bb90565bb9d9d94f11ba1
title: Attribute-Based Pricing with Usage Pricing and Cost and Margin
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_attribute_based_pricing_with_usage_pricing_and_cost_and_margin.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_attribute_based_pricing_with_usage_pricing_and_cost_and_margin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33f037edf7ae37da292f0c9098693379475dba515ec8e264f17acce3b697e566
description: A calculation matrix for attribute-based pricing can be expanded to handle usage pricing, cost and margin, or both. You must also update the PricingPlanHelper Apex class and the Pricing Plan.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Attribute-Based Pricing with Usage Pricing and Cost and Margin

A calculation matrix for attribute-based pricing can be expanded to handle usage pricing, cost and margin, or both. You must also update the PricingPlanHelper Apex class and the Pricing Plan.

Because Energy & Utilities Cloud makes extensive use of usage pricing, the example shown here is related to Energy. You can apply the same principles to matrices for ​Salesforce Industries Communications, Media, and Energy.

To use attribute-based pricing with usage pricing and/or cost and margin:

1. If you're using usage pricing, set it up as described in [Usage-Based Pricing for Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_enable_usage_pricing_for_industries_cpq.htm&release=264.0.0&type=5 "Before you start using the Multi-Site Quote and Order Capture feature, you must enable usage pricing.").
2. If you're using cost and margin, set it up as described in [Cost and Margin in EPC](https://help.salesforce.com/s/articleView?id=ind.comms_cost_and_margin_in_epc.htm&release=264.0.0&type=5 "When you create a cost for a product, you can classify it as a one-time cost or a recurring cost. Margins are calculated automatically based on the cost and prices that you have defined for each line item and the product bundle.").
3. If you're using cost and margin, set the MarginCalculationType setting to `margin`. See [CPQ Configuration Settings Reference](https://help.salesforce.com/s/articleView?id=ind.comms_t_cpq_configuration_settings_reference_148927.htm&type=5&language=en_US).
4. Create a calculation matrix similar to the matrix described in [Set Up AttributePricingMatrix](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_attributepricingmatrix.htm&release=264.0.0&type=5 "The AttributePricingMatrix enables you to implement standard attribute-based pricing. This calculation matrix is pre-configured with the column headers that define the source products, the product attributes, the MRC, the NRC, and the usage prices."), [Setting Up SourceTargetAttributePricingMatrix](https://help.salesforce.com/s/articleView?id=ind.comms_setting_up_sourcetargetattributepricingmatrix.htm&release=264.0.0&type=5 "SourceTargetAttributePricingMatrix enables you to implement attribute-based pricing based on source and target products. Using this approach, you can adjust pricing for one product based upon the attributes of another product. You can also use a parameter on the pricing plan step to specify the path to specific products in a bundle."), or [Setting Up RangeAttributePricingMatrix](https://help.salesforce.com/s/articleView?id=ind.comms_setting_up_rangeattributepricingmatrix.htm&release=264.0.0&type=5 "The RangeAttributePricingMatrix enables you to implement attribute-based pricing that evaluates a range of numeric values in an attribute or a field. Using this approach, you can override pricing for a product when, for example, the Quantity field on the line item exceeds a certain threshold or the numeric value of an attribute falls within a certain range. You can also use this matrix to allow volume-based pricing simply based on quantity alone (no attributes necessary).").
5. For usage pricing, add output columns for the unit rate and the charge measurement. For cost and margin, add an output column for the cost.
    
    In the following example, the UP and CM columns are for the unit rate and the charge measurement, and the UC column is for the cost.
    
    ![Source product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/pricingmatrixonly.png)
6. In the related calculation procedure, add variables that match the pricing variables you are using for usage pricing and cost and margin.
    
    In the following example, the variables are USAGE\_STD\_PRICE, CM, and USAGE\_STD\_COST.
    
    ![Variables and Constants](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/matrixvariables.png)
7. In the related calculation procedure, map each matrix output column to the corresponding variable. Be sure to check the **Include in Calculation Output** checkbox.
    
    ![Usage Pricing with costs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/variablemappings.png)
8. In the PricingPlanHelper Apex class, update the output map to include the variables.
    
    ![Output](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/pricingplanhelper.png)
9. Update the Pricing Plan to call the calculation procedure and calculation matrix.
    
    ![Calculate ABP](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/matrixpricingplan.png)
10. To update unit rates and costs efficiently, you can upload the data from a CSV file. See Prepare a CSV File to Upload to a Calculation Matrix.

When you view the product in the Cart, make sure that the Usage Price, Usage Price Total, and Usage Margin are as expected.

![Product Cart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/upcmcart.png)