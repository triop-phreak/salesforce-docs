---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2597b9859f1a3033d79e0497837cfe29e203cb9268ca8e2340f81c79bd145678
title: Business Owners Policy Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_business_owners_policy_overview_519688.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_business_owners_policy_overview_519688.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fbbfdc7504b18faf5f3fe7bd5e85b9cf70e6d44b5c5264139410e0ebc7b46a15
description: The Business Owners line of business gives you a fully functional example of Economy Business, and Superior Business product models, rating procedures, and business processes for quoting and issuing policies.
products:
  - Insurance
release: "264"
---
# Business Owners Policy Overview

The Business Owners line of business gives you a fully functional example of Economy Business, and Superior Business product models, rating procedures, and business processes for quoting and issuing policies.

You can use this application for reference or as a base to develop your own product models and business processes.

## Product Models and Rating Procedures

These product models and the rating procedures that calculate prices for Business Owners products at runtime underpin all the business processes in this line of business:

- Product Model: Economy Business
    
    Rating Procedure: BusinessOwnersPolicy
- Product Model: Superior Business
    
    Rating Procedure: BusinessOwnersPolicy

The product model provides the structure for the data JSON that moves through the business processes. Both the Economy and Superior product models are single-instance, which means that we intend customers to insure only one business per policy. All coverages have been designed to be configured at the policy level.

To learn more about these product models, see [Business Owners Product Model](https://help.salesforce.com/s/articleView?id=ind.insurance_business_owners_product_model_519730.htm&release=264.0.0&type=5 "To understand how the Business Owners' application works, you need to figure out how it's built. Read on to understand the Business Owners' product model.").

The rating procedures take information from the prospective customer (that becomes attribute values in the data JSON) during quoting business processes. The procedures calculate the prices for coverages, then the product model rating simulation rolls up those prices and calculates the total premium.

To learn more about these rating procedures, see [Business Owners Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_business_owners_rating_520335.htm&release=264.0.0&type=5 "When we quote and endorse the Business Owners Policy products, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages. The services do the following:").

## Business Processes

These processes guide prospective customers (and agents and brokers helping those prospects) to get a rated quote for a business product, to issue a policy for that quote, and to cancel a policy:

- [Quote PolicyBusiness Owners Quote OmniScript Flow](https://help.salesforce.com/s/articleView?id=ind.insurance_business_owners_quote_omniscript_flow_520472.htm&release=264.0.0&type=5 "The quoting flow for Business Owners' insurance is run by the BOP Quote OmniScript. Depending on the user, this OmniScript from be launched from different applications.")
- [Issue Policy](https://help.salesforce.com/s/articleView?id=ind.insurance_issue_policy_business_processes.htm&release=264.0.0&type=5 "We've created an Issue Policy business process that takes a quote and issues an insurance policy. This business process is reused across multiple lines of business.")
- [Cancel Policy](https://help.salesforce.com/s/articleView?id=ind.insurance_cancel_policy_business_process.htm&release=264.0.0&type=5 "The policy cancelation business process lets brokers and policyholders cancel an in-force policy. The policyholder receives a refund for the unutilized premium on the policy, which is calculated based on the policy effective date and the effective date of the cancelation transaction.")

These processes guide prospective customers (and agents and brokers helping those prospects) to get a rated quote for a business product, to issue a policy for that quote, and to cancel a policy.

The Business Owners Quote business process includes several sub-processes that help make it work and add functionality, such as the ability to email quote documents to a prospect.

## What's Next

Now that you've got a high-level intro to Business Owners Policy, take a look at the [Business Owners Product Model](https://help.salesforce.com/s/articleView?id=ind.insurance_business_owners_product_model_519730.htm&release=264.0.0&type=5 "To understand how the Business Owners' application works, you need to figure out how it's built. Read on to understand the Business Owners' product model.").

- **[Business Owners Product Model](https://help.salesforce.com/s/articleView?id=ind.insurance_business_owners_product_model_519730.htm&release=264.0.0&type=5)**  
    To understand how the Business Owners' application works, you need to figure out how it's built. Read on to understand the Business Owners' product model.
- **[Business Owners Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_business_owners_rating_520335.htm&release=264.0.0&type=5)**  
    When we quote and endorse the Business Owners Policy products, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages. The services do the following:
- **[Business Owners Quote Business Process](https://help.salesforce.com/s/articleView?id=ind.insurance_business_owners_quote_business_process_520457.htm&release=264.0.0&type=5)**  
    We've created a quote business process for Business Owners for you to examine, use as examples, and extend to create your own business processes for business insurance in Vlocity.