---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e04d9d8ffac664e2b8aca8e6ea95cd0f145ac379d9d0078c1956375654bff85
title: Creating General Terms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_creating_general_terms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_creating_general_terms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52f6c60a7da64e65cbad52e63296d1cdbfd297e6251e3669678002f9f67c2a1f
description: For sales contracts or frame agreements, contract administrators can define General Terms. General Terms are non-pricing terms, such as payment period, termination notice period, warranty duration, and so on.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Creating General Terms

For sales contracts or frame agreements, contract administrators can define General Terms. General Terms are non-pricing terms, such as payment period, termination notice period, warranty duration, and so on.

General Terms are set up with attributes containing picklists. Users, such as salespeople, can set values for attributes in the General Terms inherited by its Contract Type. For example, if the General Term “Payment Terms” has an attribute called “Payment Period,” users can select the picklist value of 45 days for that specific contract or frame agreement.

The basic steps are:

- Create a Product Category and Product Attributes for General Terms
- Add New General Terms
- Use General Terms in Contracts

- **[Create a Product Category and Product Attributes for General Terms](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_a_product_category_and_product_attributes_for_general_terms.htm&release=264.0.0&type=5)**  
    Before you can create general terms, you must create Product Categories and Product Attributes.
- **[Add New General Terms](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_new_general_terms.htm&release=264.0.0&type=5)**  
    After you create Product Categories and Product Attributes, you can create general terms.
- **[Use General Terms in Contracts](https://help.salesforce.com/s/articleView?id=ind.v_contracts_use_general_terms_in_contracts.htm&release=264.0.0&type=5)**  
    Use general terms in contracts by adding them in one of two ways.