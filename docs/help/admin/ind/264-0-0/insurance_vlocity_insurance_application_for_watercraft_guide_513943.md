---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 111b5ae3d231b093733357e56f433c9ebd0e25c9d7c5679c4f8e7a879fe17431
title: Insurance Application for Watercraft Guide
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_vlocity_insurance_application_for_watercraft_guide_513943.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_application_for_watercraft_guide_513943.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3631e27fbbbc465049ed103f7e5f3884d553610296eb55570d10b83b13ae98a2
description: The Insurance Application for Property & Casualty includes a fully functioning policy administration and claims system for marine insurance.
products:
  - Insurance
release: "264"
---
# Insurance Application for Watercraft Guide

The Insurance Application for Property & Casualty includes a fully functioning policy administration and claims system for marine insurance.

This Application can be used for reference or as the base for the development of product models and business processes.

This guide will orient you to the contents of the org and the business process for marine insurance.

## Product Modeling, Rating, and Business Processes

The first major task a user does in Vlocity Insurance is product modeling. The product models you create define all the products you sell and service, and how Vlocity handles those products.

The next task is creating rating procedures to price the products you've modeled, then connecting those rating procedures to your products.

In the Vlocity Insurance Application for Property & Casualty, we've created several product models and rating procedures to price them. In this document, we'll be using the marine product model.

Now comes the fun part: Using the product models and rating procedures to create business processes to quote, sell, and service your insurance products.

Here are business processes available in the Vlocity Insurance Application for Property & Casualty that appear in this guide:

- Quote
    
    Users can configure, price (rate), underwrite, and present quotes to end customers.
- Issue Policy
    
    Users can choose payment schedules and methods, enter payment information, and issue an insurance policy.
- Modify Policy (Add Endorsements/MTAs)
    
    Users can add endorsements to in-force policies.
- Cancel Policy
    
    Users can cancel in-force policies and issue refunds to end customers as needed.

In addition to the business processes described in this guide, the Insurance business app for Property & Casualty includes business processes for renewing a policy.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

To use these features for this marine insurance, [request a reference org](https://help.salesforce.com/s/articleView?id=ind.insurance_get_started_app_suite_orgs.htm&release=264.0.0&type=5 "Insurance business apps are pre-built solutions created with industry experts to help you modernize your business and focus more on your customers. These apps are delivered through reference orgs that include the Insurance managed package. To accelerate your digital transformation, these reference orgs also have sample configuration and seed data you can migrate into your production org. Industries Business App reference orgs are only available to current customers and partners.") with the Property & Casualty orgbusiness app.

- **[Watercraft Product Model](https://help.salesforce.com/s/articleView?id=ind.insurance_watercraft_product_model_513979.htm&release=264.0.0&type=5)**  
    The product model underpins all the business processes used in the Watercraft line of business. The name of this product model is **Marine**.
- **[Watercraft Attribute Catalog](https://help.salesforce.com/s/articleView?id=ind.insurance_watercraft_attribute_catalog_514260.htm&release=264.0.0&type=5)**  
    In this catalog, all attributes used for the Watercraft line of business are listed by Attribute Category. Each Attribute Category has its own table, which includes attribute codes and the product specs the attributes are used by.
- **[Watercraft Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_watercraft_rating_514632.htm&release=264.0.0&type=5)**  
    When we quote and endorse the Marine product, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages, vessels, and total premium.  The service does the following to price the product:
- **[Quote Business Process](https://help.salesforce.com/s/articleView?id=ind.insurance_quote_business_process_514979.htm&release=264.0.0&type=5)**  
    We've created a bunch of business processes for you to examine, use as examples, and extend to create your own business processes for auto insurance in Vlocity.
- **[Endorsements/MTAs for Watercraft Business Processes](https://help.salesforce.com/s/articleView?id=ind.insurance_endorsements_mtas_for_watercraft_business_processes_515631.htm&release=264.0.0&type=5)**  
    We've created a bunch of policy endorsement/MTA business processes for you to examine, use as examples, and extend to create your own endorsement/MTA business processes for watercraft insurance in Vlocity.