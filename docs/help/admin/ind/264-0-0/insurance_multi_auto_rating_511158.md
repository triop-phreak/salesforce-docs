---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c3798d16c08197aeaca4bf0dedc9880838c1fa56313c353eb345b5376e17b15
title: Multi Auto Rating
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_multi_auto_rating_511158.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_multi_auto_rating_511158.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1559762cd61538ab7600f825ac735a2dc892f0c4179226d5b91aa60ca9201fcb
description: The rating procedure we use is the auto_MultiInstanceRating Integration Procedure. It calculates the coverage prices for the Multi Auto product. Any time a broker or customer service rep generates a quote for a potential customer, the quote business process calls this rating procedure to calculate the price for that quote.
products:
  - Insurance
release: "264"
---
# Multi Auto Rating

The rating procedure we use is the auto\_MultiInstanceRating Integration Procedure. It calculates the coverage prices for the Multi Auto product. Any time a broker or customer service rep generates a quote for a potential customer, the quote business process calls this rating procedure to calculate the price for that quote.

Here's what that looks like for the Multi Auto product:

![Illustrates the rating flow for Multi Auto product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/express_multiautoratingfinalcalculation_details.png)

This video shows you the steps and processes of the Multi Auto rating procedure:

Each insurer defines how they will calculate prices for their insurance products. This rating procedure provides one realistic example for calculating auto insurance product prices. You can use our example as a guide as you decide how to create your own auto insurance rating procedure.

## Rating Input

To understand the construction of the rating procedure, you need to understand the form of the input data passed into the procedure. The Multi Auto product includes a Vehicle insured item spec as the primary multi-instance item that auto policies will insure. You can create quotes for multiple vehicles.

For a deep dive into the rating input for the Multi Auto product, see [Multi Auto Rating Input](https://help.salesforce.com/s/articleView?id=ind.insurance_multi_auto_rating_input_511210.htm&release=264.0.0&type=5 "To understand the construction of the rating procedure, you need to understand the form of the input data passed into the procedure. The Multi Auto product includes a Vehicle insured item spec as the primary multi-instance item that auto policies will insure. You can create quotes for multiple vehicles.").

## Rating Procedure

A rating is a risk-based calculation of a premium based on a set of input characteristics. We use rating procedures to price insurance products and health plans. You'll set up, map, and implement rating procedures for all your products and plans.

For details of the Multi Auto rating procedure, see [Multi Auto Rating Procedure](https://help.salesforce.com/s/articleView?id=ind.insurance_multi_auto_rating_procedure_511232.htm&release=264.0.0&type=5 "A rating is a risk-based calculation of a premium based on a set of input characteristics. We use rating procedures to price insurance products and health plans. You'll set up, map, and implement rating procedures for all your products and plans.").

## Pricing Formulas

After the rating procedure returns the coverage prices, Vlocity uses the product model pricing formulas to roll up the prices. On the product model, the premium per vehicle is calculated, and the total policy premium is calculated.

Here's what that looks like:

![Illustrates the pricing workflow for Multi Auto.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/express_autoratingtotalpricecalc_toplevel.png)

This happens on the Simulate tab of the product model. On the Multi Auto product model's Simulate tab, you'll see the Rating Inputs and Rating Outputs mapped from the rating procedure. To learn how to do this, see [Map Ratings to Product Specs](https://help.salesforce.com/s/articleView?id=ind.insurance_mapping_ratings_to_product_spec_610341.htm&release=264.0.0&type=5 "After you configure rating procedures, map ratings to your product specs. Complete this task for all your product specs, including insured item specs, insured party specs, and root product specs. OmniScripts and other components use services that read the mappings and formulas, and then return premium prices to your users.")

Under the Rating Output section of the Simulate tab, the formula to calculate the per-vehicle premium is in the **Vehicle** > **Total Pricing Formula** field. The Vehicle Total Pricing Formula is:

premiumBIPD + premiumCOLL + premiumCCD + premiumMED + premiumUM+premiumRental

The formula total policy premium for this product is in the **Multi Auto** > **Total Pricing Formula** field. The Multi Auto Total Pricing Formula is:

SUM(premiumBIPD + premiumCOLL + premiumCCD + premiumMED + premiumUM+premiumRental)

## Next Steps

After you've gotten a look at the rating procedure, go to the Multi Auto product model and try simulating the rating procedure that's mapped to the product model.

Then you can go on to the quote flows to see how the Auto Application rates products for quotes.

- **[Multi Auto Rating Input](https://help.salesforce.com/s/articleView?id=ind.insurance_multi_auto_rating_input_511210.htm&release=264.0.0&type=5)**  
    To understand the construction of the rating procedure, you need to understand the form of the input data passed into the procedure. The Multi Auto product includes a Vehicle insured item spec as the primary multi-instance item that auto policies will insure. You can create quotes for multiple vehicles.
- **[Multi Auto Rating Procedure](https://help.salesforce.com/s/articleView?id=ind.insurance_multi_auto_rating_procedure_511232.htm&release=264.0.0&type=5)**  
    A rating is a risk-based calculation of a premium based on a set of input characteristics. We use rating procedures to price insurance products and health plans. You'll set up, map, and implement rating procedures for all your products and plans.