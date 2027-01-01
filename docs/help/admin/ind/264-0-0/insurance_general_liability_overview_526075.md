---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5100616d976a672e958618b99ef9bcdbbc209b2170235bea15bf1aa775dcb961
title: General Liability Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_general_liability_overview_526075.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_general_liability_overview_526075.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88ca47d21612ecc247ae8b633537444ff27570672c59611607ec3b11de70c9ff
description: The General Liability line of business gives you a fully functional example of the General Liability product models, rating procedures, and business processes for quoting.
products:
  - Insurance
release: "264"
---
# General Liability Overview

The General Liability line of business gives you a fully functional example of the General Liability product models, rating procedures, and business processes for quoting.

You can use this application for reference or as a base to develop your own product models and business processes.

## Product Models and Rating Procedures

The product model and the rating procedure that calculate prices for General Liability products at runtime underpin all the business processes in this line of business:

- Product Model: General Liability
- Rating Procedure: Rating\_GeneralLiability

The product model provides the structure for the data JSON that moves through the business processes. The General Liability product model is single-instance, which means that we intend customers to insure only one business per policy. All coverages have been designed to be configured at the policy level.

To learn more about these product models, see [General Liability Product Model](https://help.salesforce.com/s/articleView?id=ind.insurance_general_liability_product_model_526108.htm&release=264.0.0&type=5 "To understand how the General Liability application works, you need to figure out how the General Liability product is built.").

The rating procedures take information from the prospective customer (that becomes attribute values in the data JSON) during quoting business processes. The procedures calculate the prices for coverages, then the product model rating simulation rolls up those prices and calculates the total premium.

To learn more about these rating procedures, see [General Liability Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_general_liability_rating_526478.htm&release=264.0.0&type=5 "When we quote and endorse the General Liability products, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages. The services do the following:").

## Business Processes

This process guides prospective customers (and agents and brokers helping those prospects) to get a rated quote for a commercial product.

- [Commercial Quote Business Process](https://help.salesforce.com/s/articleView?id=ind.insurance_commercial_quote_business_process_1.htm&release=264.0.0&type=5 "We've created a quote business process for General Liability for you to examine, use as an example, and extend to create your own business processes for insurance.")

## What's Next

Now that you've got a high-level intro to the General Liability line of business, look at the General Liability Product Model

- **[General Liability Product Model](https://help.salesforce.com/s/articleView?id=ind.insurance_general_liability_product_model_526108.htm&release=264.0.0&type=5)**  
    To understand how the General Liability application works, you need to figure out how the General Liability product is built.
- **[General Liability Attribute Catalog](https://help.salesforce.com/s/articleView?id=ind.insurance_general_liability_attribute_catalog_526235.htm&release=264.0.0&type=5)**  
    We've listed all the attributes used in the General Liability application here by the category they fall under.
- **[General Liability Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_general_liability_rating_526478.htm&release=264.0.0&type=5)**  
    When we quote and endorse the General Liability products, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages. The services do the following:
- **[Commercial Quote Business Process](https://help.salesforce.com/s/articleView?id=ind.insurance_commercial_quote_business_process_1.htm&release=264.0.0&type=5)**  
    We've created a quote business process for General Liability for you to examine, use as an example, and extend to create your own business processes for insurance.