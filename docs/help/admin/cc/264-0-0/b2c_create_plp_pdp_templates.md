---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc8db505d0a89e19e836cfa3dd3a4b49e043b777558c971189f435adc385e497
title: Create a PLP Template for Page Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_create_plp_pdp_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_create_plp_pdp_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b946067c47a2ec02b65e8eca9e49d240b5b81b279be48e07799f4b0587ca07eb
description: In B2C Commerce Page Designer, a Product List or Product Detail page template is a single page that you reuse across multiple categories and products. When a Product List or Product Detail page is required in the B2C Commerce storefront, the template page assigned to the category appears, populated with the appropriate product information. This procedure walks through building a Product List template from the Storefront Reference Architecture (SFRA) reference components and assigning it to a category.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a PLP Template for Page Designer

In B2C Commerce Page Designer, a Product List or Product Detail page template is a single page that you reuse across multiple categories and products. When a Product List or Product Detail page is required in the B2C Commerce storefront, the template page assigned to the category appears, populated with the appropriate product information. This procedure walks through building a Product List template from the Storefront Reference Architecture (SFRA) reference components and assigning it to a category.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)

Important The SFRA reference components are examples of how to implement Product Listing and Product Detail template pages. Typically, your developer modifies these examples or creates other page types and component types to meet your storefront requirements. The steps to create the page template for your storefront vary depending on how the developer creates the page types and component types. The following procedure assumes you’re using the reference components with no modifications, as they’re provided in SFRA. This procedure is intended only to help you understand the concepts of creating Product Listing and Product Detail templates.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note If at any point the Promotional Content Banner is the last object on the grid wall, it drops from the page to prevent gaps. For example, if there are two products on the grid wall and the Promotional Content Banner is placed in grid three, it doesn’t appear. This implementation is specific to these components delivered by SFRA. Use custom component implementations if this example is a problematic implementation.

1. From the Page Designer visual editor, click **New**.
2. Select the **Product Listing Page** page layout.
3. Assign one or more categories from your catalog to the page.
    
    For example, assign the page to the category for men's clothing. All subcategories under men's clothing are implicitly selected.
4. Enter a name and description for the page, and click **Next**.
5. Review the page information, and click **Save & Create**.
    
    The page appears in the visual editor. The Product Listinging component is already in the main region of the page because the developer specified that the main region is populated with that component whenever a page is created.

## Add and Configure Components on the Page Template

Select the information to display, add components to the template, and publish the B2C Commerce Page Designer page.

1. To select which information to display for the Product Listing component:
    1. Click the Preview Settings icon at the top of the page![Preview Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_page_designer_preview_icon.png) at the top of the page.
    2. Select a category for **Dynamic Attributes**, and click **Apply**.
        
        In this case, the page is already assigned to the men's clothing category. The Product Listinging component is populated with men's clothing information, using the sorting rules defined in Business Manager.
2. To add a Dynamic Banner to the page, click the ![Plus sign for adding components](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_page_designer_components_icon.png) icon to open the **Components** menu, and then drag the Dynamic Banner into the top region of the page.
    
    The Dynamic Banner displays the image and text configured in Business Manager for the category displayed on the page, in this case, men's clothing.
3. (Optional) To specify that the Dynamic Banner uses the image and text from a category other than the one currently displayed in the page, click the edit icon ![Edit icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_page_designer_edit_icon_small.png) next to **Value assigned to page**. Select a different category.
4. To override the image or text configured in Business Manager for the category selection, enter **Banner Image** or **Banner Text**. For example, you can specify that the text for the banner is Men's Clothing regardless of what's configured for the text in Business Manager.
5. Click the ![Plus sign for adding components](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_page_designer_components_icon.png) icon to open the **Components** menu, and then drag the Image With Text component into the Product Listinging Layout component in the main region of the page.
    
    Use the Image With Text component to add a static image and text within the product listing. The products displayed on the page now flow around the static image and text.
6. Configure the Image With Text component with the appropriate image and text.
7. When you're satisfied with the contents of the Product Listing template page, click **Publish**.
    
    When a category assigned to this Product Listing template page renders in the storefront, the template page is populated with the appropriate content.

#### See Also

- [Create a Page Using Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_create_page.htm&release=264.0.0&type=5 "Create a B2C Commerce Page Designer page in the visual editor, add and configure components, and publish it to your storefront. A page creation wizard walks you through the initial setup. These steps apply to all storefronts, including Storefront Next and SFRA.")
- [Show Components by Category on Product List and Product Detail Pages](https://help.salesforce.com/s/articleView?id=cc.b2c_manage_component_visibility_dyn_pages.htm&release=264.0.0&type=5 "Show different components on a B2C Commerce Page Designer Product List or Product Detail template page based on the category being rendered. This applies to pages that use category as their dynamic attribute. For example, specify that a certain component appears when the category is women’s clothes and a different component appears when the category is electronics.")
- [Preview Page Designer Pages](https://help.salesforce.com/s/articleView?id=cc.b2c_preview_pd_page_task.htm&release=264.0.0&type=5 "Preview a B2C Commerce Page Designer page as specific customers see it, on certain dates, or when they arrive from a URL with a particular source code. You can also preview the page on different devices, at custom pixel dimensions, and in portrait or landscape orientation.")