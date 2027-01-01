---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28112bf73ab873bafd68762e22945cbba18ceefed287751b020b95a390cb081c
title: Create Account-Specific Product Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_admin_manage_prod_assortment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_admin_manage_prod_assortment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11d4f10ae54ee2c25d25dcbc2d2f20feed2ee2affbe92df6a7782608a09a48e9
description: An account-specific product list, either global or time-dependent with up to 1,000 products, limits an account plan or customer business plan to only the products relevant to that account.
products:
  - Consumer Goods
release: "264"
---
# Create Account-Specific Product Lists

An account-specific product list, either global or time-dependent with up to 1,000 products, limits an account plan or customer business plan to only the products relevant to that account.

To ensure that the account plan for an account shows only the products that are relevant for the account and not all your products, create an account-specific product list.

In an account plan and customer business plan, KAMs can see only the products that are in the account’s product list, and can create promotions only for these products.

An account-specific product list can either be a global list or a time-dependent list, and can have up to 1000 products.

- **[Global Product Lists](https://help.salesforce.com/s/articleView?id=ind.tpm_global_product_list.htm&release=264.0.0&type=5)**  
    Depending on the KPI codes defined in the sales organization of an account, a global list is created for the account. After a product is added to the account’s global list, the product can’t be deleted from the list, unless the product list is deleted.
- **[Time-Dependent Product Lists](https://help.salesforce.com/s/articleView?id=ind.tpm_timedependant_product_list.htm&release=264.0.0&type=5)**  
    A time-dependent product list contains products that are relevant for an account for a specific period. For example, if you plan to run a promotion for a product only for a specific period for an account, add the product to a time-dependent product list.