---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 252e92a8605d8f772dd5c3317bfced5cec0eb46b9c03d6ad5ef420bdc0c1fc01
title: Cart Sharing in B2B Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_sharecartsetup.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_sharecartsetup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f6eef3af2e3f04c4f7eba9c77b16b90b708051233a7d6dfad165354a77965c4
description: With the advanced cart management feature, B2B Commerce buyers can share a cart with other people on their account and control what each person can do with the cart. Cart sharing helps teams collaborate on an order and route it for internal approval before anyone buys.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Cart Sharing in B2B Commerce

With the advanced cart management feature, B2B Commerce buyers can share a cart with other people on their account and control what each person can do with the cart. Cart sharing helps teams collaborate on an order and route it for internal approval before anyone buys.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note To share carts, buyers must have the Customer Community Plus license or a license with a higher level of privileges.

Cart sharing is supported only when all collaborators share the same currency and pricing. Multiple currencies and user-specific pricing aren't supported. A cart can have up to three collaborators by default. You can configure a cart to have up to 10 collaborators.

The cart owner is the buyer who creates the cart. Only the owner can share the cart, add or remove collaborators, change a collaborator's permission level, and delete the cart. These actions stay with the owner even after sharing the cart. The cart owner assigns one of three permission levels to each collaborator, so reviewers can view carts, contributors can edit the cart, and purchasers can complete the purchase.

- View Only: View the cart's products, pricing, and activity history. Collaborators with View Only access can't change the cart.
- Edit: Add and remove items, update quantities, and edit the cart's name and description, in addition to View Only access.
- Checkout: Complete the purchase, apply promo codes, and select shipping, in addition to Edit access. When a collaborator with checkout access completes a purchase, that collaborator becomes the owner of the resulting order. The order appears in the collaborator's order history, not the cart owner's. The order owner manages cancellations, returns, and reorders. The cart owner sees a cart activity entry that records who checked out the cart. The checkout URL includes the cart ID.

Buyers share their carts from the View Options menu on the cart page. Buyers can decide whether a collaborator Can View, Can Edit, and Can Checkout a cart.

## Considerations

- If a cart is shared, then the buyer manager loses access to that particular cart.
- While a collaborator proceeds to checkout, the cart is locked for everyone. Other collaborators can see who's checking out and that the cart is temporarily locked. The lock releases automatically when the checkout session expires. Checkout sessions expire after 48 hours, by default. To release the lock early, the collaborator who started checkout can edit the cart or add items to a cart.
- When a cart owner removes access, the cart no longer appears in the collaborator's cart list.

- **[Enable Cart Sharing](https://help.salesforce.com/s/articleView?id=commerce.comm_enablecartsharing.htm&release=264.0.0&type=5)**  
    Enable buyers to share carts in your B2B Commerce store from the store settings. Turn on this setting to ensure that buyers can share carts with other collaborators. You can also view shared cart history and track collaborator actions using the Shared Cart Activity component.

#### See Also

- [Enable Advanced Carts for B2B Buyers](https://help.salesforce.com/s/articleView?id=commerce.comm_customize_enablemulticart.htm&release=264.0.0&type=5 "Configure your store to allow buyers to organize their purchases into independent project-based carts. To enable this feature, contact your Account Executive. After the advanced cart feature is enabled in your store, use Experience Builder to add advanced cart management components to your store.")
- [Cart Import and Export](https://help.salesforce.com/s/articleView?id=commerce.comm_cartimportexport.htm&release=264.0.0&type=5 "Allow buyers to import products into a cart or export cart contents in B2B Commerce by uploading or downloading a CSV file. Buyers can use a CSV file to quickly add multiple line items to a cart without manual entry, or export a cart’s contents to a CSV file for offline review, editing, or record-keeping. Import and export uses the Cart Details component. Cart exports are subject to a daily limit of 1,000 data exports per account.")
- [LWR Store Components](https://help.salesforce.com/s/articleView?id=commerce.comm_components.htm&release=264.0.0&type=5 "B2B stores created with the unified Commerce Store template share the same Commerce components in Experience Builder.")