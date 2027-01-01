---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b449f7c437bba00fda110fea9d040be395da98feb2dc9a34acbf22f8ff285652
title: Essential Business Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_essential_business_overview_527784.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_essential_business_overview_527784.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 560e4b558340d9a6dae749ae2396e85722d08fe92c72ffc94c3f38d3b911c58a
description: The General Liability line of business gives you a fully functional example of the Essential Business product model, rating procedure, and business processes for quoting.
products:
  - Insurance
release: "264"
---
# Essential Business Overview

The General Liability line of business gives you a fully functional example of the Essential Business product model, rating procedure, and business processes for quoting.

You can use this application for reference or as a base to develop your own product models and business processes.

## Product Models and Rating Procedures

The product model and the rating procedure that calculate prices for Essential Business products at runtime underpin all the business processes in this line of business:

- Product Model: Essential Business
- Rating Procedure: Rating\_EssentialBusiness

The product model provides the structure for the data JSON that moves through the business processes. The Essential Business product model is single-instance, which means that we intend customers to insure only one business per policy. All coverages have been designed to be configured at the policy level.

To learn more about these product models, see [Essential Business Product Model](https://help.salesforce.com/s/articleView?id=ind.insurance_essential_business_product_model_527817.htm&release=264.0.0&type=5 "To understand how the Commercial Business application works, you need to figure out how it's built. Read on to understand the Essential Business product model.").

The rating procedures take information from the prospective customer (that becomes attribute values in the data JSON) during quoting business processes. The procedures calculate the prices for coverages, then the product model rating simulation rolls up those prices and calculates the total premium.

To learn more about these rating procedures, see [Essential Business Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_essential_business_rating_528429.htm&release=264.0.0&type=5 "When we quote and endorse the Commercial products, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages. The services do the following:").

## Business Processes

This process guides prospective customers (and agents and brokers helping those prospects) to get a rated quote for a commercial product:

- [Commercial Quote Business Process](https://help.salesforce.com/s/articleView?id=ind.insurance_commercial_quote_business_process_1.htm&release=264.0.0&type=5 "We've created a quote business process for General Liability for you to examine, use as an example, and extend to create your own business processes for insurance.")

## What's Next

Now that you've got a high-level intro to the General Liability line of business, look at the General Liability Product Model

- **[Essential Business Product Model](https://help.salesforce.com/s/articleView?id=ind.insurance_essential_business_product_model_527817.htm&release=264.0.0&type=5)**  
    To understand how the Commercial Business application works, you need to figure out how it's built. Read on to understand the Essential Business product model.
- **[Essential Business Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_essential_business_rating_528429.htm&release=264.0.0&type=5)**  
    When we quote and endorse the Commercial products, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages. The services do the following: