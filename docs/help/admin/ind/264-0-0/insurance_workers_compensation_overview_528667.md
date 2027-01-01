---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3ddec31b79c96173c299098e2805695e72abf69eee638ddb73afc18919e46e0
title: Workers Compensation Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_workers_compensation_overview_528667.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_workers_compensation_overview_528667.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd55f8a92bfaf00e447dc49f7a478f0cb34873cb8f9874339792d429c962f041
description: The Commercial line of business gives you a fully functional example of the Workers Compensation product models, rating procedures, and business processes for quoting.
products:
  - Insurance
release: "264"
---
# Workers Compensation Overview

The Commercial line of business gives you a fully functional example of the Workers Compensation product models, rating procedures, and business processes for quoting.

You can use this application for reference or as a base to develop your own product models and business processes.

## Product Models and Rating Procedures

The product model and the rating procedure that calculate prices for Workers Compensation products at runtime underpin all the business processes in this line of business:

- Product Model: Workers Compensation
- Rating Procedure: WorkersCompensationNCCIRating

The product model provides the structure for the data JSON that moves through the business processes. The Workers Compensation product model is single-instance, which means that we intend customers to insure only one Business Insured Item per quote. All coverages have been designed to be configured at the policy level.

To learn more about these product models, see [Workers Compensation Product Model](https://help.salesforce.com/s/articleView?id=ind.insurance_workers_compensation_product_model_528700.htm&release=264.0.0&type=5 "To understand how the Workers Compensation application works, you need to figure out how the General Liability product is built.").

The rating procedures take information from the prospective customer (that becomes attribute values in the data JSON) during quoting business processes. The procedures calculate the prices for coverages, then the product model rating simulation rolls up those prices and calculates the total premium.

To learn more about these rating procedures, see [Workers Compensation Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_workers_compensation_rating_529012.htm&release=264.0.0&type=5 "When we quote and endorse the Workers Compensation product, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages. The services do the following:").

## Business Processes

This process guides prospective customers (and agents and brokers helping those prospects) to get a rated quote for a commercial product:

- [Commercial Quote Business Process](https://help.salesforce.com/s/articleView?id=ind.insurance_commercial_quote_business_process_1.htm&release=264.0.0&type=5 "We've created a quote business process for General Liability for you to examine, use as an example, and extend to create your own business processes for insurance.")

## What's Next

Now that you've got a high-level intro to the General Liability line of business, look at the [Workers Compensation Product Model](https://help.salesforce.com/s/articleView?id=ind.insurance_workers_compensation_product_model_528700.htm&release=264.0.0&type=5 "To understand how the Workers Compensation application works, you need to figure out how the General Liability product is built.").

- **[Workers Compensation Product Model](https://help.salesforce.com/s/articleView?id=ind.insurance_workers_compensation_product_model_528700.htm&release=264.0.0&type=5)**  
    To understand how the Workers Compensation application works, you need to figure out how the General Liability product is built.
- **[Workers Compensation Attribute Catalog](https://help.salesforce.com/s/articleView?id=ind.insurance_workers_compensation_attribute_catalog_528822.htm&release=264.0.0&type=5)**  
    We've listed all the attributes used in the Workers Compensation application here by the category they fall under.
- **[Workers Compensation Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_workers_compensation_rating_529012.htm&release=264.0.0&type=5)**  
    When we quote and endorse the Workers Compensation product, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages. The services do the following: