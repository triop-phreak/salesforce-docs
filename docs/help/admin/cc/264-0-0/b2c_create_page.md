---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 050c82e4cefc993a40a920a27a54234a00cbda96257448992410bd2337d7eba6
title: Create a Page Using Page Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_create_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_create_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7986cfa7f29f22baf234294007c39990749924ecc08297bccadafc7b589c57fe
description: Create a B2C Commerce Page Designer page in the visual editor, add and configure components, and publish it to your storefront. A page creation wizard walks you through the initial setup. These steps apply to all storefronts, including Storefront Next and SFRA.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Page Using Page Designer

Create a B2C Commerce Page Designer page in the visual editor, add and configure components, and publish it to your storefront. A page creation wizard walks you through the initial setup. These steps apply to all storefronts, including Storefront Next and SFRA.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

To create and manage pages using the Page Designer visual editor, a user’s role includes functional permission Manage\_All\_Libraries in the organization context. Or, a user’s role can include Manage\_Site\_Library in the context of the site for which they’re creating pages.

1. Click **App Launcher** ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Content** | **Pages**.
2. Click **New**.
3. Select a page layout.
    
    ![Select a page layout when creating a new page in Page Designer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_pd_create_detail_page.png)
4. If you’re creating a Product List or Product Detail template page, select the categories that you want to assign to the page.
    
    When you assign a category to a page, all subcategories are implicitly assigned to the same page unless you explicitly change the assignment for a subcategory. You can assign a category to only one Product List and only one Product Detail page. You can skip the category assignment step during page creation and assign or change the categories later in Page Settings. For steps that are specific to SFRA, see [Create a PLP Template for Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_create_plp_pdp_templates.htm&release=264.0.0&type=5 "In B2C Commerce Page Designer, a Product List or Product Detail page template is a single page that you reuse across multiple categories and products. When a Product List or Product Detail page is required in the B2C Commerce storefront, the template page assigned to the category appears, populated with the appropriate product information. This procedure walks through building a Product List template from the Storefront Reference Architecture (SFRA) reference components and assigning it to a category.").

## Set Up the Page and Add Components and Content Blocks

Name the B2C Commerce Page Designer page, set its language, and add and configure components and content blocks.

1. If you're creating a Product Detail template page, assign one or more products to the page. Search for product IDs and select the desired products.
2. Select a Page Language.
    
    Create the page in your base language, typically the default locale. Page Designer adds a variation of the page for each locale in the fallback hierarchy defined in Business Manager. Use the page variations to localize components for each locale. Components that you don't localize use the fallback hierarchy defined in Business Manager.
3. Enter a name and ID for the page.
    
    The ID must be unique among all pages and content assets. To change a page's ID later, open the page, click the Page Settings icon, and edit the ID on the **General** tab.
4. (Optional) Enter a description for the page.
5. Review the information you entered.
    
    To make changes, click **Edit** next to the information you want to change.
6. When all the information is correct, click **Save & Create**.
    
    The new page appears in the visual editor. To open another page, select the page name. A page list opens, where you can search for a page. Some dynamic pages, such as the product listing page and product detail page, display information based on the category or product being rendered. Typically, information from the first category assigned to the page appears. If no category or product appears on the page, or to see a different category or product, click the Preview Settings icon ![Preview Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_page_designer_preview_icon.png) at the top of the page.
7. To add components to the page, click the icon to open the **Components** menu. ![A plus sign, for adding components](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_page_designer_components_icon.png) 
    
    If the developer assigned default components to regions, those components are prepopulated on the page. Change or remove the default components. Also [copy up to 10 components](https://help.salesforce.com/s/articleView?id=cc.b2c_page_designer_copy_components.htm&release=264.0.0&type=5 "Copy a component in the visual editor and paste it into any region or component that accepts it, so your B2C Commerce Page Designer pages stay consistent across your site. The list of copied components holds up to 10 components at a time.") at a time and paste them across pages (if the target region or component accepts the component).
8. Select a component type, and drag it into a region on the page.
    
    Page Designer supports a maximum component nesting depth of five levels.
    
    If you can't drag a component into a region, verify that the region accepts that component type. Contact your developer for supported component types.
    
    The component is added to the page, but with no attributes configured.
9. On the **Properties** tab in the component settings, configure the component attributes.
    
    Components support content asset binding. To bind a component's attributes to content asset attributes instead of entering content directly, click **Select Content Asset**. For more information, see [Bind Component Attributes to Content Assets](https://help.salesforce.com/s/articleView?id=cc.b2c_pd_bind_content_asset.htm&release=264.0.0&type=5 "Bind a component attribute to a content asset attribute in B2C Commerce Page Designer so the component dynamically displays the content asset's data.").
10. To add a content block, click the Content Blocks icon, and then drag the content block onto the page or into a region.
    
    A content block shows the **Content Block** icon. Select the content block name to open the Content Blocks list. On **Settings** for the selected content block, **Content Block Name** is the name, and **Usage** lists the pages and regions that use the content block. A save applies everywhere the content block is used. See [Add a Content Block to a Page in Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_cb_add_to_page.htm&release=264.0.0&type=5 "Drag a saved content block from the Content Blocks toolbar onto a B2C Commerce Page Designer page to reuse the same content across pages. After you add a block, future edits to the block automatically appear on every page where the block is used.") and [View Content Block Usage and References in Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_cb_view_usage.htm&release=264.0.0&type=5 "See all the pages and B2C Commerce storefront regions where a content block is currently used. Reviewing usage helps you understand the impact of changes before editing or deleting a content block.").

## Control Visibility, Preview, and Publish the Page

Control when components are visible, preview the page, and publish the B2C Commerce Page Designer page.

1. To specify for which customers, locales, and times a component is visible, select the settings under **Schedule and Targeting** on the **Settings** tab in the component settings. Or click the dropdown menu next to the component’s name, and select **Targeting**.
    
    By controlling the visibility, you can add more than one component to a region. For the targeting options and steps, see [Set Component Visibility and Targeting](https://help.salesforce.com/s/articleView?id=cc.b2c_create_visibility_rules_components.htm&release=264.0.0&type=5 "Control which components appear on a B2C Commerce storefront. Show components only to specific customer groups, during certain times, or for specific locales, or target a component for a campaign or promotion.").
2. Add one or more components to every region of the page.
    
    Some components include regions that require additional components.
3. Click **Save**.
4. (Optional) To preview how the page looks for specific customers on certain dates, from different source codes, with different dynamic attributes, or on different devices, click the Preview Settings icon ![Preview Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_page_designer_preview_icon.png).
    
    For the viewport, pixel dimension, and orientation options, see [Preview Page Designer Pages](https://help.salesforce.com/s/articleView?id=cc.b2c_preview_pd_page_task.htm&release=264.0.0&type=5 "Preview a B2C Commerce Page Designer page as specific customers see it, on certain dates, or when they arrive from a URL with a particular source code. You can also preview the page on different devices, at custom pixel dimensions, and in portrait or landscape orientation.").
5. When you’re satisfied with how the page looks, click **Publish** to make the page available online.
    
    When you create a page, Page Designer shares it with all sites through the shared library in unpublished mode. Publish or unpublish the page separately for each site.

For SFRA storefronts:

- When using the rich text editor, format text using the Heading1, Heading2, Heading3, Heading4, and Paragraph tags. When the page appears in the storefront, the text’s formatting corresponds to the styles in the browser’s CSS. To open a larger window in which to edit the text, click the expand icon. ![Expand icon with arrows pointing outward](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_page_designer_rte_full_screen_icon.jpg).
- Some components have dynamic attributes that by default use the category or product being rendered to determine which contents to display. To override the category or product passed to the page, click the edit icon ![Edit icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_page_designer_edit_icon_small.png) next to **Value assigned to page**. Select a different category.

#### See Also

- [Preview Page Designer Pages](https://help.salesforce.com/s/articleView?id=cc.b2c_preview_pd_page_task.htm&release=264.0.0&type=5 "Preview a B2C Commerce Page Designer page as specific customers see it, on certain dates, or when they arrive from a URL with a particular source code. You can also preview the page on different devices, at custom pixel dimensions, and in portrait or landscape orientation.")
- [Set Page Visibility and Targeting for a Page Designer Page](https://help.salesforce.com/s/articleView?id=cc.b2c_create_visibility_rules.htm&release=264.0.0&type=5 "Control when and to whom a B2C Commerce Page Designer page is visible. Make the page visible only to certain customers or only during certain dates and times, or target the page for a campaign or promotion. Build customer groups to include, or exclude, specific regions or locales.")
- [Set Component Visibility and Targeting](https://help.salesforce.com/s/articleView?id=cc.b2c_create_visibility_rules_components.htm&release=264.0.0&type=5 "Control which components appear on a B2C Commerce storefront. Show components only to specific customer groups, during certain times, or for specific locales, or target a component for a campaign or promotion.")
- [Configure Custom Page Attributes for Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_config_custom_attrs.htm&release=264.0.0&type=5 "If the developer created custom page-level attributes for a B2C Commerce Page Designer page type, configure the attributes in Page Settings.")
- [Copy a Page Designer Page](https://help.salesforce.com/s/articleView?id=cc.b2c_copy_page.htm&release=264.0.0&type=5 "Copy a B2C Commerce Page Designer page to reuse its settings and content. The copy has a different page ID.")