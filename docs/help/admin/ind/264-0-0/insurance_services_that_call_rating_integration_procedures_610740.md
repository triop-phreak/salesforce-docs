---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4175a022cc80d6e9ddcf58748804f310040cbbdb86585b2a126367b2148702ff
title: Services that Call Rating Integration Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_services_that_call_rating_integration_procedures_610740.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_services_that_call_rating_integration_procedures_610740.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae3d27ac4fa58c6345065ba63b9a19f421c7fc505bae658a09406d2a3a825f70
description: When you create a rating Integration Procedure, think about what services call it. The services inform how you create the Integration Procedure and the structure of input and output data.
products:
  - Insurance
release: "264"
---
# Services that Call Rating Integration Procedures

When you create a rating Integration Procedure, think about what services call it. The services inform how you create the Integration Procedure and the structure of input and output data.

Some common services that rate products are:

- InsProductService:getRatedProducts
    
    This service fetches products and rates them, then returns them to the caller. It's often the service that first rates a product during a quote flow.
    
    To learn about the options that can be set that could impact the rating Integration Procedure, see [InsProductService:getRatedProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__getratedproducts.htm&release=264.0.0&type=5 "Use this service to get an array of one or more products, priced using rating procedures attached to those products. This service also includes extra features such as tax and fee calculations, filtering, and performance optimization.").
- InsProductService:getRatedGroupProducts
    
    This service fetches large group and small group products and rates them, then returns them to the caller. It's often the service that first rates a product during a quote flow. To learn about the service options that can impact the rating Integration Procedure, see [InsProductService:getRatedGroupProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__getratedgroupproducts.htm&release=264.0.0&type=5 "This service is used only with small group products that use a census. The service allows the products to be kept with the product service.").
- InsProductService:repriceProduct
    
    This service calls the rating procedure to rerate products when a user makes changes to the insured items and coverages on a quote. To learn about the service options that can impact the rating Integration Procedure, see [InsProductService:repriceProduct](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__repriceproduct.htm&release=264.0.0&type=5 "Use this service to price one product using the rating procedure attached to that product. This service is usually called when a user selects a product and customizes its coverage.").
- InsQuoteService:priceRootItem
    
    This service rates a target root item on a quote. To learn about it, see [InsQuoteService:priceRootItem](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__pricerootitem.htm&release=264.0.0&type=5 "Use this service to calculate the price (and optionally, taxes and fees) for a target root item and its children under a Quote.").
- InsQuoteService:updateQuoteLine
    
    If the `reprice` option is set to `true` on this service, it calls the rating procedure. To learn about it, see [InsQuoteService:updateQuoteLine](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__updatequoteline.htm&release=264.0.0&type=5 "Use this service to update items on the quote.").
- InsEnrollmentService:getRatedProducts
    
    This service fetches products and rates them for a specific enrollee and their dependents, then returns them to the caller. To learn about the service options that can impact the rating Integration Procedure, see [InsEnrollmentService:getRatedProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservice__getratedproducts.htm&release=264.0.0&type=5 "Use the service to return a list of eligible products for a given enrollee and their dependents. The rate band prices for each product are displayed when the plan's rate type is Composite.").