---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15401df8a4f588be134f6bc141373688ec409c193d9fcafcb6ea4768fb0dee79
title: Link Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_linking_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_linking_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5aeb0043bc60ca3270d7b910c99d60e89a122da6bff935ff0cc94fa141db9a2
description: Use the Links tab in the B2C Commerce Product Editor to create links between products. Link from or to products.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Link Products

Use the Links tab in the B2C Commerce Product Editor to create links between products. Link from or to products.

Use the Links tab in the Product Editor to create links between products. You can link from or to products. For example, you might want to show the spare parts for a product on the product detail page and show "fits for..." at the spare parts detail page without having to maintain two relationships. For example, create two products Vacuum\_cleanerX and NozzleX. Under Vacuum\_cleanerX, list NozzleX as a product link to link them on the product detail page. Then list Vacuum\_cleanerX as a product link for NozzleX, so that you can show all the nozzles on one "fits for..." page on the storefront showing links to each respective vacuum\_cleaner.

Business Manager includes a product recommendations feature that enables you to link a product to another product or a category to a product. We encourage you to use this feature instead of product links.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Products and Catalogs** | **Products** | **product**.
2. Lock the product.
3. On the Product page Links tab, in the Linked From section, select a link type to view, from the Link type dropdown.
4. Select the Link type.
    
     
    | Option | Description |
    | --- | --- |
    | Replacement | Offer similar/substitute products to shoppers |
    | Cross-Selling | To incite shoppers to purchase more than originally intended, offer related products. |
    | Up-Selling | To incite shoppers to purchase higher-priced products, offer alternative, higher-value products. |
    | Accessory | To incite shoppers to purchase more than originally intended, for example, offer a matching handbag with a pair of shoes, offer complementary products. |
    | Follow-up | Refer to follow-up versions of the product. |
    | Different Order Unit | Refer to follow-up versions of the product with a different order unit. |
    | Spare Parts | Offer available spare parts for a product. |
    | Other | Provide a different type of link. |
5. Select or enter the products to which you want to link.
    1. Enter one or more product IDs (separated by semi-colons) and click **Create Link**.
        
        You select the link type first. You can't change the link type after you’ve created the link.
    2. Click **Search to Create>>,** select as many products as required, and click **Create Link**.
6. Click **Remove** to remove a selected link.
7. Click the **Hide** or **Show** links to hide or show the contents of each section, making the information more readable if you have many links.
8. To view help on the link types, click **Link Type**.
9. In the Linked To section, view the products that are linked to the product with which you are working. Only change the nature of the links from within each product you are linked to.