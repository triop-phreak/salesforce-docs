---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59e4f93aefd98d369e6e0c7d584884c00ffd7f4b96443cef4999e351ffea9eb9
title: Object Relationships for Modeling Energy & Utility Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_object_relationships_for_modeling_energy_and_utility_customers_283213.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_object_relationships_for_modeling_energy_and_utility_customers_283213.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 582b49f7be3bfbc51e6ff382d973ce8aee85e3c3845ba812b33399ae1d72c413
description: Learn about best practices for modeling customer accounts in the Energy & Utilities data model.
products:
  - Energy and Utilities
release: "264"
---
# Object Relationships for Modeling Energy & Utility Customers

Learn about best practices for modeling customer accounts in the Energy & Utilities data model.

For B2B customers, Salesforce recommends:

- One business account per business entity or customer, organized into a hierarchy to reflect the structure of the company
- One or more billing accounts to reflect the billing relationships of the customer, depending on the level in the customer hierarchy at which bills are issued
- One service account per premises
- One asset per service point or product

A B2C customer might have only a consumer account that includes billing and location data.

Although one asset per service point is most common, assets can be mapped to each business or consumer account or premises. Large B2B customers might have one asset per product bundle or per commodity unit rate (child product).

In the following B2C variations, billing information is included in the consumer account, but service accounts are separate:

- One customer owns one house — one consumer account has one contact
    
    ![A demo object relationship model of one customer owning one house](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/b2cstd.png)
- Two customers own one house — one consumer account has two contacts
    
    ![A demo object relationship model for two customers owning a house](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/b2c2owners1house.png)
- One customer owns two houses — two service accounts share one consumer account
    
    ![A demo object relationship model of one customer owning two houses](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/b2c1owner2houses.png)
- One customer is the owner of one house and the authorized contact for another customer who is a family member — two consumer accounts share one contact
    
    ![A demo object relationship model for a customer owning a house and being the authorized contact for another customer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/b2c1owner1auth.png)

For small-to-medium B2B customers, similar variations for business accounts are possible. For example, as with houses, a person can own more than one business and a business can be owned by more than one person.

A multisite B2B customer might have:

- More than one business account
- Hierarchies of business, billing, or service accounts
- Numerous contacts for various accounts
- Multiple assets per service point, such as one asset per product bundle or per commodity unit rate (child product)
- Contracts instead of or in addition to assets

With those exceptions, the same basic structure usually works. Variations depend on the business scenario or focus (for example, sales vs. service) that the provider wants to implement.

The advantages of this basic data architecture are:

- Different views of the customer are directly accessible, including an overview of the locations at which a customer is serviced.
- A relationship with one customer at a location can be different from the relationship with another customer at the same location.
- There is flexibility for combining parties.
- Context-dependent data (commercial, service, billing) is available.
- Master data (locations where a customer is serviced) facilitates the creation of and is independent of transactional data (such as opportunities, quotes, and orders).