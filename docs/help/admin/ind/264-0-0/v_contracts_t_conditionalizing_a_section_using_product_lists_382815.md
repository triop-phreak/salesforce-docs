---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c3db6fc74fa19eee96ae6f62a6c354bbf176ca3bab752c34aa5a26267f8b707
title: Conditionalizing a Section Using Product Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_conditionalizing_a_section_using_product_lists_382815.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_conditionalizing_a_section_using_product_lists_382815.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68bf93508b14fcc6145bb8400bb85a5a0a50e26f16a95e09ede80311e2a76ae4
description: You can conditionalize a section to appear only if one or more products appear in the header item. Basic conditions include or exclude sections based on products.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Conditionalizing a Section Using Product Lists

You can conditionalize a section to appear only if one or more products appear in the header item. Basic conditions include or exclude sections based on products.

You can include a Vlocity Web Template section only if certain criteria are met. For example, you may need to add a clause in a contract document only if a specific product has been included. If the product name in any contract line item matches a product name listed in the condition, the section appears in the contract.

To conditionalize a section using a product list:

1. In the Document Template Designer, in the **Products on Which This Section Is Conditionally Based** area, enter the first product name.
    
    The type ahead feature enables you to find products more quickly.
    
    ![A screenshot of the Document Template designer. Products on Which This Section Is Conditionally Based​​ area, enter the first product name. The type ahead feature enables you to find products more quickly.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_documenttemplatedesigner_conditionalproducts.jpg)
2. Select the product name.
3. To enter another name, repeat steps 1 and 2.
4. When you are done adding products, click **Save Section**.