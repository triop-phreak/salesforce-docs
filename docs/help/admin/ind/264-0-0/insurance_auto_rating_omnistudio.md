---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08c210a3b72a0989a8570cf5da21d52f1e7d1fc8324d11faf8a7a83b99a7fda9
title: Auto Rating
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_auto_rating_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_auto_rating_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5374fb6f507046b72b923a8faa3317a6e3258f8811a67de100ccb5148bb5b12f
description: When we quote and endorse Auto products, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages, vehicles, and total premium.
products:
  - Insurance
release: "264"
---
# Auto Rating

When we quote and endorse Auto products, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages, vehicles, and total premium. 

The service does the following to price the product:

1. Pulls data from the Multi Auto product model to form the rating input data.
2. Calls the rating procedure and rating input data to calculate the coverage prices. The rating procedure is mapped to the vehicle (Insured Item Spec) for the Multi Auto product.
3. Takes the coverage price data returned by the rating procedure, then inserts it into the product model.
4. Rolls up the coverage prices to the vehicles using the vehicle pricing formula.
5. Rolls up the vehicle prices to the total (quoted) premium price.

Here's what that looks like for the Multi Auto product:

![Price Roll Up on the Multi Auto Root Product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-e50b5332-4eb0-c5af-1774-9dfb41fa6a02-en.png)

For details of the rating procedure of Auto products, see:

- [Multi Auto Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_multi_auto_rating_omnistudio.htm&release=264.0.0&type=5 "The rating procedure we use is the auto_MultiInstanceRating Integration Procedure. It calculates the coverage prices for the Multi Auto product. Any time a broker or customer service rep generates a quote for a potential customer, the quote business process calls this rating procedure to calculate the price for that quote.")
    
    The rating procedure we use is the auto\_MultiInstanceRating Integration Procedure. It calculates the coverage prices for the Multi Auto product. Any time a broker or customer service rep generates a quote for a potential customer, the quote business process calls this rating procedure to calculate the price for that quote.
- [Commercial Auto Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_commercial_auto_rating_omnistudio.htm&release=264.0.0&type=5 "When we quote and endorse Auto products, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages, vehicles, and total premium. ")
    
    When we quote and endorse Auto products, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages, vehicles, and total premium.

- **[Multi Auto Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_multi_auto_rating_omnistudio.htm&release=264.0.0&type=5)**  
    The rating procedure we use is the auto\_MultiInstanceRating Integration Procedure. It calculates the coverage prices for the Multi Auto product. Any time a broker or customer service rep generates a quote for a potential customer, the quote business process calls this rating procedure to calculate the price for that quote.
- **[Commercial Auto with OmniStudio](https://help.salesforce.com/s/articleView?id=ind.insurance_commercial_auto_with_omnistudio.htm&release=264.0.0&type=5)**  
    The Commercial line of business gives you a fully functional example of the Commercial Auto product models, rating procedures, and business processes for quoting and issuing policies.