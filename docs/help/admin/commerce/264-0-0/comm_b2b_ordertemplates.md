---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a2266153c0f3e2e1cc869fbb3642fbc798a0c35ca37eb8c047e1e1fe5bc05b0
title: Order Templates in a B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_b2b_ordertemplates.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_b2b_ordertemplates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20f95c3e8b036f1c265508649165b2a6152d0d35be09f18ffcc59c84b99c95c5
description: Buyers can save products and entire carts to order templates, then add those templates to a cart for faster repeat orders. Saved products keep their selected configurations, including configured bundles, quantities, and subscription selections.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Order Templates in a B2B Store

Buyers can save products and entire carts to order templates, then add those templates to a cart for faster repeat orders. Saved products keep their selected configurations, including configured bundles, quantities, and subscription selections.

Order templates reduce the time that buyers spend rebuilding routine carts. This time saving especially benefits buyers making replenishment orders and other repeat purchases.

If your B2B store was created before Winter '27:

- On the Product page, in the Product Detail Purchase Options component, update the component settings. Disable the options under the Add to List Button section, and enable the options under the Add to Order Templates Button section.
- On the Cart page, replace the existing cart component with the Cart Detail component.
- On the My Profile and My Account pages, add Order Templates as a navigation item.
- If the navigation list on the My Profile page includes the My List component, remove the component.
- If your store Header has a List Badge component, remove the component.
- (Optional) To view bundle information in an order template, on the Order Template Detail page, in the Order Template Items component settings, enable the Show View Label option under Bundle Details.

From the Product Details page, a buyer saves a product to an order template with its selected configuration, including quantity and subscription selections. A buyer can also save an entire cart to an order template.

When the buyer is ready to reorder, they add one or more older templates to a cart and continue to checkout. To place products from several templates in one order, the buyer adds those templates to the same cart.

From the Order Template list page, buyers can rename a template or edit its description, remove products from a template, and delete a template. Buyers can also rename an order template or edit its description from the order template's details page.

#### See Also

- [Use Experience Builder to Design a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_experience_builder.htm&language=en_US)