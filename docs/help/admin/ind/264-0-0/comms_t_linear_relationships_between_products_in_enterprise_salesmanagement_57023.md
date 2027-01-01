---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 755d208a1bb388969b69f93d2f4a664c3dbd7f98dce9bee20bd722c59e6ca105
title: Manage Linear Relationships Between Products in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_linear_relationships_between_products_in_enterprise_salesmanagement_57023.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_linear_relationships_between_products_in_enterprise_salesmanagement_57023.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94a5a033feaa5605677bd36ec048a863459cafd4ffab19bdf1731015c2065aa7
description: When a product's functionality depends on another product, the product admin creates a linear relationship between the two products. After adding the related products to the Cart, they can be linked or de-linked. For example, the admin can create a linear relationship where the Unlimited Data Add-on product relies on the Business Postpaid Pro Plan product. A sales agent can then link or de-link these products in the working cart or the Summary tab of the enterprise quote page or enterprise order page.
products:
  - Communications
release: "264"
---
# Manage Linear Relationships Between Products in Enterprise Sales Management (Managed Package)

When a product's functionality depends on another product, the product admin creates a linear relationship between the two products. After adding the related products to the Cart, they can be linked or de-linked. For example, the admin can create a linear relationship where the Unlimited Data Add-on product relies on the Business Postpaid Pro Plan product. A sales agent can then link or de-link these products in the working cart or the Summary tab of the enterprise quote page or enterprise order page.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

See [Linear Relationships Between Products](https://help.salesforce.com/s/articleView?id=ind.comms_inear_relationships_between_products.htm&language=en_US)

- **[Create a Linear Relationship in Enterprise Sales Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_linear_relationships_between_products_in_enterprise_salesmanagement_57023.htm&release=264.0.0&type=5)**  
    Product admins can create linear relationships where devices and/or add-ons rely on a plan by setting the relationship type to Relies on, so that sales agents can link them.
- **[Link and De-link Products in the Working Cart](https://help.salesforce.com/s/articleView?id=ind.comms_t_linear_relationships_between_products_in_enterprise_salesmanagement_57023.htm&release=264.0.0&type=5)**  
    Once a product admin creates and configures linear relationships between products, a sales agent can then link or de-link the products.
- **[Link and De-link Products in the Enterprise Quote Page or Enterprise Order Page](https://help.salesforce.com/s/articleView?id=ind.comms_t_linear_relationships_between_products_in_enterprise_salesmanagement_57023.htm&release=264.0.0&type=5)**  
    Once a product admin creates and configures linear relationships between products, a sales agent can then link or de-link the products.
- **[Attribute Propagation for Pricing in Linear Relationships](https://help.salesforce.com/s/articleView?id=ind.comms_t_linear_relationships_between_products_in_enterprise_salesmanagement_57023.htm&release=264.0.0&type=5)**  
    Attribute Propagation allows attribute values from the target product instance to be propagated to the source product instance, enabling their use in pricing calculations. The product admin can define the attribute propagation logic for any product relationship that uses the Relies On type. Attribute propagation is based on the relationship between the source and target product instances, where attributes from the related (target) product are mapped to the source product's attributes.

## Create a Linear Relationship in Enterprise Sales Management

Product admins can create linear relationships where devices and/or add-ons rely on a plan by setting the relationship type to Relies on, so that sales agents can link them.

Linear relationships can be formed between:

- A product and another product/bundle/bundle child product.
- A bundle and another product/bundle/bundle child product.
- A bundle child product and another product/bundle/bundle child product.

A product may have multiple linear relationships - one with another product, one with a bundle, and so on at once. A product may act as a related product for many products at once. To create a linear relationship between two products, see [Create a Linear Relationship](https://help.salesforce.com/s/articleView?id=ind.create_a_linear_relationship.htm&language=en_US).

## Link and De-link Products in the Working Cart

Once a product admin creates and configures linear relationships between products, a sales agent can then link or de-link the products.

Link and de-link products in the working cart by performing the following steps. As an example, consider a relationship between two products: Unlimited Data Add-on and Business Postpaid PRO Plan. The Business Postpaid PRO Plan is the related product.

1. Go to the enterprise quote or enterprise order that you want to work on. You can create or reopen an enterprise quote. You can also create or reopen an enterprise order.
2. Click **+Add Products**. Select and add products to the cart and ensure that there are no errors.
3. You can see pre-configured relationships (if any) of a product that you've added to the cart under Relationship Rules, or when you click the link icon![link icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/link_icon.png).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note
    
    Products to Relate is auto-populated if you add a quantity of the related product to the cart which is less than or equal to the default quantity set while creating the relationship. This acts as a suggestion for you to link the products. For example, suppose the default quantity for Business Postpaid PRO Plan was set as 1 while creating the relationship, and you add 1 quantity of Business Postpaid PRO Plan to the cart. Then Products to Relate for Unlimited Data Add-on shows "Business Postpaid PRO Plan (default)" as a suggestion so you can link these two products. If you add a quantity higher than the default, then it appears blank.
4. Click the Products to Relate edit icon![edit icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/edit_icon.png). The Edit Product Relationships dialog box appears.
    
    You can view the related products and cardinalities here.
5. In the Edit Product Relationships dialog box, select the related product that you want to link and click Save.
    
    This action populates Products to Relate with the related product that you select. For example, "Business Postpaid PRO Plan".
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note
    
    You can only select related products that satisfy the cardinality of the relationship. For example, suppose the maximum quantity for Business Postpaid PRO Plan was set as 2 while creating the relationship. If you add 3 quantities of Business Postpaid PRO Plan to the cart, then you won't be able to select Business Postpaid PRO Plan. You can decrease the quantity of Business Postpaid PRO Plan in the cart and try again.
6. Select the checkbox for the relationship under Relationship Rules. Click **Link Products**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note
    
    If you've added enterprise quote members or enterprise order members, then the relationship is cloned for each of them. When two products are linked, a record is created in the Quote - Product Relationship object or the Order - Product Relationship object. This linkage information is carried forward from the enterprise quote or enterprise order to the final orders.
7. You can de-link products in the working cart by performing the following steps:
    1. Click the link icon ![link icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/link_icon.png) for the product whose linkage information you want to view.
    2. Click **De-Link** for the related product that you want to de-link.

## Link and De-link Products in the Enterprise Quote Page or Enterprise Order Page

Once a product admin creates and configures linear relationships between products, a sales agent can then link or de-link the products.

View relationships and link or de-link products in the Summary tab of the enterprise quote page or enterprise order page by performing the following steps.

1. Go to the Summary tab.
2. In the Displaying dropdown list, select **Product Relationship**.
    
    This action displays the Related Product and Product Status columns. A warning appears if you have added products with relationships and not linked them, or if you've created links that do not satisfy the relationship cardinality.
3. In the Related Product column, click the edit icon ![edit icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/edit_icon.png) for the product that you want to link with related products.
    
    The Edit Product Relationships dialog box appears. You can view the related products and cardinalities here.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note Starting from the Winter' 24 release of Enterprise Sales Management and beyond, you can add products with linear relationships to quotes from the Summary tab. See [Add Assets to a Quote in Enterprise Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_add_assets_to_quote.htm&release=264.0.0&type=5 "Select assets in the asset viewer and add them to new or existing quotes of the business account. Edit, delete, or remove assets as needed.") .
4. In Edit Product Relationships dialog box, to set context of your search, you can select any one of these options from the dropdown list.
    
    - Current Quote or Current Enterprise Order
    - Assets
    - Open Orders
    - Open Quotes
    - All
    
    By default, open orders and open quotes refer to orders and quotes with the "Draft" status. You can customize the ESM/getRelatedProducts Integration Procedure to modify the definition of open orders and open quotes.
    
    This action links the products and updates the Product Status.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note
    
    If you create links that don't satisfy the relationship rules, you'll see a warning. However, you can still go ahead and create final orders. When you link two products, a record is created in the Quote - Product Relationship object or the Order - Product Relationship object. This linkage information is carried forward from the enterprise quote or enterprise order to the final orders. It is also carried forward from the enterprise quote to the enterprise order, if an enterprise order is created from the quote.
5. You can de-link products in the Summary tab by performing the following steps:
    1. Click the link icon ![link icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/link_icon.png) under Product Status to display the linkage information.
    2. Click De-Link for the related product that you want to de-link.

## Attribute Propagation for Pricing in Linear Relationships

Attribute Propagation allows attribute values from the target product instance to be propagated to the source product instance, enabling their use in pricing calculations. The product admin can define the attribute propagation logic for any product relationship that uses the Relies On type. Attribute propagation is based on the relationship between the source and target product instances, where attributes from the related (target) product are mapped to the source product's attributes.

See [Attribute Propagation for Pricing in Linear Relationships](https://help.salesforce.com/s/articleView?id=ind.attribute_propagation_for_pricing_in_linear_relationships.htm&language=en_US)