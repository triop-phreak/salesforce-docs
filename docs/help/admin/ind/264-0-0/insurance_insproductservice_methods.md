---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2dc4755ef6022b4674a36f8b4b7560be2d0f8d4fe99e55817de993038ef2cf50
title: InsProductService Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insproductservice_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e158e61860ec11ca248c8fc595943f30ab4f06b18d5d2d41117a23086b7fb92b
description: These are the InsProductService methods.
products:
  - Insurance
release: "264"
---
# InsProductService Methods

These are the InsProductService methods.

- **[InsProductService:cloneProduct](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__cloneproduct.htm&release=264.0.0&type=5)**  
    Use this service to clone a product.
- **[InsProductService:getCoverages](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__getcoverages.htm&release=264.0.0&type=5)**  
    Use this service to get all the coverages for a product spec.
- **[InsProductService:getEligibleProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__geteligibleproducts.htm&release=264.0.0&type=5)**  
    Use this service to find and return a list of products that match the criteria you specify.
- **[InsProductService:getRatedGroupProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__getratedgroupproducts.htm&release=264.0.0&type=5)**  
    This service is used only with small group products that use a census. The service allows the products to be kept with the product service.
- **[InsProductService:getRatedProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__getratedproducts.htm&release=264.0.0&type=5)**  
    Use this service to get an array of one or more products, priced using rating procedures attached to those products. This service also includes extra features such as tax and fee calculations, filtering, and performance optimization.
- **[InsProductService:repriceProduct](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__repriceproduct.htm&release=264.0.0&type=5)**  
    Use this service to price one product using the rating procedure attached to that product. This service is usually called when a user selects a product and customizes its coverage.
- **[InsProductService: runRules](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__runrules.htm&release=264.0.0&type=5)**  
    Use this service to run rules on a product without repricing that product.