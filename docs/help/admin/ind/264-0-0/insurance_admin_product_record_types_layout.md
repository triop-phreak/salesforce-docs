---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db39ee5b912353c542213c27c50dedfe0a221cd7ac3c0ad97ba600885a12a090
title: Set Up the Product Record Types and the Product Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_product_record_types_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_product_record_types_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37ba97afb853fd959d97dee08ffb1a342201104d954b8aa5b837adc78c960253
description: Create specification types for the product specification record types and adjust the Product layout.
products:
  - Insurance
release: "264"
---
# Set Up the Product Record Types and the Product Layout

Create specification types for the product specification record types and adjust the Product layout.

1. Create a product record type and product specification record type for each of the following.
    
    - Coverage
    - InsuredItem
    - InsuredParty
    - Product
    
    See [Create Product Specifications in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_create_product_specifications.htm&release=264.0.0&type=5 "With Product Catalog Management, you can define a specification type for the products that are unique to your industry. A product specification type is associated with a product specification record type.").
2. From the object management settings for Product, go to Page Layouts and click **Product Layout**.
3. Drag and drop these fields to your product page layout.
    - Configure During Sale
    - Based On
    - Availability Date
    - Discontinued Date
    - End Of Life Date
    - Product SKU
    - Display URL
    - Sell Only With Other Products
    - Is Assetizable
    - Product Type
    - Specification Type
4. Add these related lists to your product page layout.
    - Categories
    - Product Selling Model Option
    - Inherited Attributes
    - Overridden Inherited Attributes
    - Product Qualifications
    - Product Disqualifications
    - Child Components
    - Overridden Bundle Components
    - Overridden Product Component Attributes
    - Product Component Group
    - Overridden Product Component Groups

- **[Create Product Specifications in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_create_product_specifications.htm&release=264.0.0&type=5)**  
    With Product Catalog Management, you can define a specification type for the products that are unique to your industry. A product specification type is associated with a product specification record type.