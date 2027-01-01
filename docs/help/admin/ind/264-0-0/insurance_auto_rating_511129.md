---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 696ffd8e648eff1aa6fe29857dfcee1f2350971cdca4c3f3a60c0031ab3cd8cc
title: Auto Rating
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_auto_rating_511129.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_auto_rating_511129.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ada35b75f7de68882d959fbe90f2d53889b9835b5a982df7fe3bbc73861b4b05
description: "When we quote and endorse Auto products, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages, vehicles, and total premium. The service does the following to price the product:"
products:
  - Insurance
release: "264"
---
# Auto Rating

When we quote and endorse Auto products, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages, vehicles, and total premium.  The service does the following to price the product:

1. Pulls data from the Multi Auto product model to form the rating input data.
2. Calls the rating procedure and rating input data to calculate the coverage prices.
3. Takes the coverage price data returned by the rating procedure, then inserts it into the product model.
4. Rolls up the coverage prices to the vehicles using the vehicle pricing formula.
5. Rolls up the vehicle prices to the total (quoted) premium price.

Here's what that looks like for the Multi Auto product:

![Illustrates the rating flow for Multi Auto product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/express_multiautoratingfinalcalculation_details.png)

For details of the rating procedure of Auto products, see:

- [Multi Auto Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_multi_auto_rating_511158.htm&release=264.0.0&type=5 "The rating procedure we use is the auto_MultiInstanceRating Integration Procedure. It calculates the coverage prices for the Multi Auto product. Any time a broker or customer service rep generates a quote for a potential customer, the quote business process calls this rating procedure to calculate the price for that quote.")
    
    The rating procedure we use is the auto\_MultiInstanceRating Integration Procedure. It calculates the coverage prices for the Multi Auto product. Any time a broker or customer service rep generates a quote for a potential customer, the quote business process calls this rating procedure to calculate the price for that quote.
- [Commercial Auto Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_commercial_auto_rating_527467.htm&release=264.0.0&type=5 "When we quote and endorse Auto products, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages, vehicles, and total premium. ")
    
    When we quote and endorse Auto products, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages, vehicles, and total premium.

- **[Multi Auto Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_multi_auto_rating_511158.htm&release=264.0.0&type=5)**  
    The rating procedure we use is the auto\_MultiInstanceRating Integration Procedure. It calculates the coverage prices for the Multi Auto product. Any time a broker or customer service rep generates a quote for a potential customer, the quote business process calls this rating procedure to calculate the price for that quote.