---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27a04587d92378a7bacb8907e3f9608cdf6424b120282e875a793952b9815ea8
title: Page Designer for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_creating_pd_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_creating_pd_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe4b2d2aef48616f54b269af68f6bbf4f8f7fb34ec507e08faa7a689c6fd07ed
description: Page Designer is a B2C Commerce feature that lets merchants use a visual editor in Business Manager to design, schedule, and publish custom storefront pages by dragging page and component types. Developers create the reusable page types and component types with standard development processes and tools.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Page Designer for B2C Commerce

Page Designer is a B2C Commerce feature that lets merchants use a visual editor in Business Manager to design, schedule, and publish custom storefront pages by dragging page and component types. Developers create the reusable page types and component types with standard development processes and tools.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Merchants can use the same page and component types to create a variety of pages independently, without going back to the developer for updates. The typical Page Designer implementation process includes these steps.

- The ecommerce marketing director meets with the developer to discuss the pages, components, layouts, and assets required for the storefront.
- The developer creates the reusable page types and component types that support the ecommerce marketing director's requirements.
- The developer uploads the custom cartridge that contains the page and component types and another custom cartridge that contains supporting UI artifacts to a site.
- The merchant uses the Page Designer visual editor in Business Manager to build storefront pages using the page and component types that the developer has implemented.

Page Designer also supports content asset data binding, which allows components to dynamically pull content from content assets. This means you can reuse the same content across multiple pages and update it from a single location. For more information, see [Content Asset Data Binding in Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_pd_content_asset_binding.htm&release=264.0.0&type=5 "With content asset data binding, you author a piece of content once and reuse it across many B2C Commerce Page Designer components and pages, so a single edit to the content asset updates everywhere it appears. Find out how data binding works, which attributes you can bind, and how visibility and localization behave.").

- **[Create a Page Using Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_create_page.htm&release=264.0.0&type=5)**  
    Create a B2C Commerce Page Designer page in the visual editor, add and configure components, and publish it to your storefront. A page creation wizard walks you through the initial setup. These steps apply to all storefronts, including Storefront Next and SFRA.
- **[Import from Figma (Beta)](https://help.salesforce.com/s/articleView?id=cc.b2c_import_from_figma.htm&release=264.0.0&type=5)**  
    Merchant Agent matches a Figma frame to a component your storefront already has. Use that component on a page or as a content block. Business Manager fills the component's properties from the frame. It does not build a new component from the frame's layout.
- **[Create a PLP Template for Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_create_plp_pdp_templates.htm&release=264.0.0&type=5)**  
    In B2C Commerce Page Designer, a Product List or Product Detail page template is a single page that you reuse across multiple categories and products. When a Product List or Product Detail page is required in the B2C Commerce storefront, the template page assigned to the category appears, populated with the appropriate product information. This procedure walks through building a Product List template from the Storefront Reference Architecture (SFRA) reference components and assigning it to a category.
- **[Configure Custom Page Attributes for Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_config_custom_attrs.htm&release=264.0.0&type=5)**  
    If the developer created custom page-level attributes for a B2C Commerce Page Designer page type, configure the attributes in Page Settings.
- **[Copy a Page Designer Page](https://help.salesforce.com/s/articleView?id=cc.b2c_copy_page.htm&release=264.0.0&type=5)**  
    Copy a B2C Commerce Page Designer page to reuse its settings and content. The copy has a different page ID.
- **[Copy Page Designer Components](https://help.salesforce.com/s/articleView?id=cc.b2c_page_designer_copy_components.htm&release=264.0.0&type=5)**  
    Copy a component in the visual editor and paste it into any region or component that accepts it, so your B2C Commerce Page Designer pages stay consistent across your site. The list of copied components holds up to 10 components at a time.
- **[Filter Page Designer Pages](https://help.salesforce.com/s/articleView?id=cc.b2c_pd_filter_pages.htm&release=264.0.0&type=5)**  
    Narrow the B2C Commerce Page Designer page list by status, layout, assignment, folder, or creation date.
- **[Delete a Page Designer Page](https://help.salesforce.com/s/articleView?id=cc.b2c_delete_pd_page.htm&release=264.0.0&type=5)**  
    Delete one or more B2C Commerce Page Designer pages that you no longer need.
- **[Export a Page Designer Page](https://help.salesforce.com/s/articleView?id=cc.b2c_pd_export_page.htm&release=264.0.0&type=5)**  
    Download one B2C Commerce Page Designer page, and the content on that page, as a library XML file.
- **[Import Page Designer Pages](https://help.salesforce.com/s/articleView?id=cc.b2c_pd_import_page.htm&release=264.0.0&type=5)**  
    Add or update B2C Commerce Page Designer pages from a library XML file on the Pages list.
- **[Organize Page Designer Pages in Folders](https://help.salesforce.com/s/articleView?id=cc.b2c_page_designer_folders.htm&release=264.0.0&type=5)**  
    Assign B2C Commerce Page Designer pages to one or more content library folders.
- **[Content Asset Data Binding in Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_pd_content_asset_binding.htm&release=264.0.0&type=5)**  
    With content asset data binding, you author a piece of content once and reuse it across many B2C Commerce Page Designer components and pages, so a single edit to the content asset updates everywhere it appears. Find out how data binding works, which attributes you can bind, and how visibility and localization behave.
- **[Preview Page Designer Pages](https://help.salesforce.com/s/articleView?id=cc.b2c_preview_pd_page_task.htm&release=264.0.0&type=5)**  
    Preview a B2C Commerce Page Designer page as specific customers see it, on certain dates, or when they arrive from a URL with a particular source code. You can also preview the page on different devices, at custom pixel dimensions, and in portrait or landscape orientation.
- **[Enable Searching for a Page Designer Page](https://help.salesforce.com/s/articleView?id=cc.b2c_enable_search_task.htm&release=264.0.0&type=5)**  
    Make a B2C Commerce Page Designer page discoverable in storefront site search. In Page Settings, mark the page searchable, add it to the sitemap, and assign search keywords so customers find it when they search your storefront.
- **[Configure SEO Settings for a Page Designer Page](https://help.salesforce.com/s/articleView?id=cc.b2c_config_seo_settings_for_pd.htm&release=264.0.0&type=5)**  
    Set the search-engine optimization metadata for a B2C Commerce Page Designer page, including its URL, page title, meta description, and meta keywords, so external search engines index and rank the page. This procedure doesn't apply to dynamic Product Detail or Product List pages, which use Page Meta Tag Rules instead.
- **[Create a Search-Driven Redirect for a Page Designer Page](https://help.salesforce.com/s/articleView?id=cc.b2c_create_search_driven_redirect.htm&release=264.0.0&type=5)**  
    Route a storefront search to a specific B2C Commerce Page Designer page. In Business Manager Search, create a search-driven redirect that maps one or more keywords to the page's ID as the Content ID.
- **[Upload and Manage Files in the Content Library for Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_manage_media.htm&release=264.0.0&type=5)**  
    Upload, organize, and delete the files in your content library with the Media Manager. The files are then available when you build B2C Commerce Page Designer pages.
- **[Set Page Visibility and Targeting for a Page Designer Page](https://help.salesforce.com/s/articleView?id=cc.b2c_create_visibility_rules.htm&release=264.0.0&type=5)**  
    Control when and to whom a B2C Commerce Page Designer page is visible. Make the page visible only to certain customers or only during certain dates and times, or target the page for a campaign or promotion. Build customer groups to include, or exclude, specific regions or locales.
- **[Set Component Visibility and Targeting](https://help.salesforce.com/s/articleView?id=cc.b2c_create_visibility_rules_components.htm&release=264.0.0&type=5)**  
    Control which components appear on a B2C Commerce storefront. Show components only to specific customer groups, during certain times, or for specific locales, or target a component for a campaign or promotion.
- **[Show Components by Category on Product List and Product Detail Pages](https://help.salesforce.com/s/articleView?id=cc.b2c_manage_component_visibility_dyn_pages.htm&release=264.0.0&type=5)**  
    Show different components on a B2C Commerce Page Designer Product List or Product Detail template page based on the category being rendered. This applies to pages that use category as their dynamic attribute. For example, specify that a certain component appears when the category is women’s clothes and a different component appears when the category is electronics.
- **[Manage Localization for a Page Designer Page](https://help.salesforce.com/s/articleView?id=cc.b2c_localized_page.htm&release=264.0.0&type=5)**  
    When you add a page in B2C Commerce Page Designer, create it in your base language, typically your default locale. Page Designer then adds a variation for each locale in the fallback hierarchy defined in Business Manager. Use the page variations to localize components for each locale as needed.
- **[Bulk Localization of Page Designer Pages](https://help.salesforce.com/s/articleView?id=cc.b2c_localize_bulk_pages.htm&release=264.0.0&type=5)**  
    Export the localizable elements of many B2C Commerce Page Designer pages at once, and import the translated content when it's ready. You configure this process with two custom jobs in Business Manager.
- **[Export Elements for Bulk Localization for Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_localize_bulk_pages_for_devs_exp.htm&release=264.0.0&type=5)**  
    To speed up the localization process, export the localizable elements of one or more B2C Commerce Page Designer pages with custom jobs.
- **[Import Elements for Bulk Localization for Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_localize_bulk_pages_for_devs_imp.htm&release=264.0.0&type=5)**  
    To speed up the localization process, import the localized elements of one or more B2C Commerce Page Designer pages with custom jobs.