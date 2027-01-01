---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff7ab810de7628fba9a374ee3dbba2759d8b31685a5d47a7367c8a4a5a511f30
title: The Most Important Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_most_important_objects_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_most_important_objects_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47276cc917662b2486755886ad49d3adcdf032990f5007763592335ab04d5364
description: The Property & Casualty Application includes a broad range of Salesforce standard objects and custom objects.
products:
  - Insurance
release: "264"
---
# The Most Important Objects

The Property & Casualty Application includes a broad range of Salesforce standard objects and custom objects.

For property and casualty insurance, the most important of these objects are:

- Product
    
    This object is where admins create product models to rate and sell. All the child specs, child spec attribute configurations and rules, product-level attributes, workflow rules, surcharges, and product details are configured and stored.
- Quote
    
    This object has a LWC-based UI that lets Insurance and Administration users generate and administrate quotes.
    
    The Quote object connects to sub-objects, such as Quote Line Item. To learn more about the Quote object, see [Vlocity Insurance Quote Object Model](https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_quoteobject_model_614266.htm&release=264.0.0&type=5 "We've extended the Salesforce quote data model to store Insurance-specific data in quotes. When Insurance quoting uses the functionality of both Insurance and Salesforce to store all the data associated with that quote.").
- Policies
    
    The Policies object is actually the Salesforce standard Asset object that we've renamed. It contains policy record data.
- Claim
    
    This object has an LWC-based UI that lets Vlocity Administrator, Vlocity Insurance, and Vlocity Adjuster Dashboard work with claims.
    
    This object stores all claim data. It includes subobjects such as Claim Line Items.