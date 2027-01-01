---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c39ea5ced659b1a936dc1ffe4a33a42c92fdebbee026c70073e1b0c9ed875cd8
title: LWR Setup Pathway
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/svc_site_lwr_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.svc_site_lwr_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d8d94c07c290f864f64bd4e12ac4d02ab20e322e8455dc3e2c9ceb902ecc25d
description: Take the LWR setup pathway to set up your Service Catalog Site using the LWR framework.
products:
  - Service Cloud
release: "264"
---
# LWR Setup Pathway

Take the LWR setup pathway to set up your Service Catalog Site using the LWR framework.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

To set up an LWR Service Catalog site, use the Build Your Own (LWR) template. This template is highly customizable where you can create advanced styling and configurations. In addition, the template supports only data categories. No other templates are supported.

When you use this template, you’re provided a standard Home page that you can configure to your preferences. Automated configuration of the Service Catalog site pages and components isn’t available. You must set up all these pages and configure the components, which include:

- Adding Data Categories to your Service Catalog site.
- Building the Service Catalog and Network Data Category object pages and the standard Search page.
- Configuring the components on these pages.

Before you take the steps, make sure you:

- Have data categories. See [Create a Data Category Group](https://help.salesforce.com/s/articleView?id=service.svc_dc.htm&release=264.0.0&type=5 "Data categories offer an alternative type of categorization for catalog items. Data categories are used with other Service products such as Knowledge. Organizing catalog items under a data category makes those catalog items viewable on LWR sites.") and [Work with Data Categories](https://help.salesforce.com/s/articleView?id=service.category_whatis.htm&type=5&language=en_US).
- Review [Find Your Way Around Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_designer_ui.htm&type=5&language=en_US).
- Review [LWR Service Catalog Site Guidelines](https://help.salesforce.com/s/articleView?id=service.svc_site_lwr_guidelines.htm&release=264.0.0&type=5 "Review the provided guidelines before using the LWR framework to build your Service Catalog Site.").

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip Deactivate your community in the administration settings of your site. Be sure to complete all steps without interruption and then publish your site to save the changes. If you stop before completing all steps, publish your changes before leaving Experience Builder. See [Publish Your Experience Builder Site Customizations](https://help.salesforce.com/s/articleView?id=experience.community_designer_publish.htm&type=5&language=en_US).

1. **[LWR Service Catalog Site Guidelines](https://help.salesforce.com/s/articleView?id=service.svc_site_lwr_guidelines.htm&release=264.0.0&type=5)**  
    Review the provided guidelines before using the LWR framework to build your Service Catalog Site.
2. **[Add Data Categories to Your Site](https://help.salesforce.com/s/articleView?id=service.svc_site_dc_lwr.htm&release=264.0.0&type=5)**  
    Make your data categories available in your LWR Service Catalog to provide an intuitive site indexing of all your catalog items, categories, and their hierarchies.
3. **[Set Up the Home Page](https://help.salesforce.com/s/articleView?id=service.svc_site_home_page_lwr.htm&release=264.0.0&type=5)**  
    The BYO (LWR) template contains a standard Home page that is optional to configure if you want to display your catalog items that are set as featured.
4. **[Set Up Your Site Navigation Menu](https://help.salesforce.com/s/articleView?id=service.svc_site_nav_menu_lwr.htm&release=264.0.0&type=5)**  
    Add a site menu tab for Service Catalog to provide users quick access to browse your catalog items.
5. **[Set Up the Search Page](https://help.salesforce.com/s/articleView?id=service.svc_site_lwr_search.htm&release=264.0.0&type=5)**  
    Build a standard search page and configure a search bar for your customers to search for catalog items in your site.
6. **[Set Up the Service Catalog Site Pages](https://help.salesforce.com/s/articleView?id=service.svc_site_pages_setup_lwr.htm&release=264.0.0&type=5)**  
    Create and configure the Service Catalog site pages for customers to browse your catalog.
7. **[Change the Data Category Path Shown in Your Site](https://help.salesforce.com/s/articleView?id=service.svc_site_dc_path.htm&release=264.0.0&type=5)**  
    Use Salesforce Workbench to edit the default data category path customers see when they’re browsing your Service Catalog site.