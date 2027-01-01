---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20a6bb608185ce0caea7eea0bc2a490c7637a9ef172e8aa57b4c994d9877a2e0
title: Clone Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_clone_products_606465.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_clone_products_606465.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 415e2b0432d8d029c8d7d66c923f6d0ed12f1dac37837e19c843bb8c22920a09
description: If you need to create a bunch of similar product models that contain many of the same child specs and attributes and rules, it's much quicker to clone and modify a product than it is to model each one from scratch.
products:
  - Insurance
release: "264"
---
# Clone Products

If you need to create a bunch of similar product models that contain many of the same child specs and attributes and rules, it's much quicker to clone and modify a product than it is to model each one from scratch.

1. Clone a product.
    1. Go to the Products page and click the product you want to clone.
    2. On the Product Detail page, click the clone button created in the previous task.
    3. Click **Continue** on the message that appears.
    4. On the new (cloned) product, make any needed changes to any part of the product.
2. Change the product code assigned to the cloned product.
    1. Go to the Details tab on the Product Details page of the cloned product.
    2. Click **Edit** at the top right side of the page.
    3. By default, the cloned product's product code = <original product code>CLONED. We recommend you change the Product Code to a unique set of characters that doesn't include the word CLONED.
    4. Click **Save**.
3. Customize the new product model. On a cloned product model, you can make any changes you want to any part of the product.