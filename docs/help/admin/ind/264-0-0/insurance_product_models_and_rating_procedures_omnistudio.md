---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e10a39c8d23e43d74fcc8527362915bdd9d4228e838d7f272f4511e6d490a4a7
title: Product Models and Rating Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_product_models_and_rating_procedures_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_product_models_and_rating_procedures_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 775bd8f1f0f31cb36cf438b45d510a95571ed27a1e498c6fdef1b0c9fd0234db
description: The product model and the rating procedure that calculate prices for Commercial Auto at runtime underpin all the business processes.
products:
  - Insurance
release: "264"
---
# Product Models and Rating Procedures

The product model and the rating procedure that calculate prices for Commercial Auto at runtime underpin all the business processes.

- Product Model: Commercial Auto
- Rating Procedure: CommercialAutoRating

The product model provides the structure for the data JSON that moves through the business processes. The Commercial Auto product model is single-instance, which means that we intend customers to insure only one business per policy. All coverages have been designed to be configured at the policy level.

To learn more about the product model, see [Commercial Auto Product Model](https://help.salesforce.com/s/articleView?id=ind.insurance_commercial_auto_product_model_omnistudio.htm&release=264.0.0&type=5 "The Commercial Auto product is a single-instance product model that lets businesses create quotes for multiple vehicles that are tied to a single location.").

The rating procedures take information from the prospective customer (that becomes attribute values in the data JSON) during quoting business processes. The procedures calculate the prices for coverages, then the product model rating simulation rolls up those prices and calculates the total premium.

To learn more about these rating procedures, see [Commercial Auto Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_commercial_auto_rating_omnistudio.htm&release=264.0.0&type=5 "When we quote and endorse Auto products, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages, vehicles, and total premium. ").