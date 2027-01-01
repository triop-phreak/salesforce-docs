---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 286c1dc9a50e8d3ec3e3e4fdda3067bdb5ba35d2dedc195454725f2668ab0102
title: Aura Setup Pathway
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/svc_site_aura_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.svc_site_aura_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49751491434b075ac579c40bccdcdce789088b546cffd98d7efe8c9af601c173
description: Take the Aura setup pathway to set up your Service Catalog Site using the Aura framework.
products:
  - Service Cloud
release: "264"
---
# Aura Setup Pathway

Take the Aura setup pathway to set up your Service Catalog Site using the Aura framework.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Three templates are available for you to quickly set up an Aura Service Catalog site:

- [Build Your Own (Aura)](https://help.salesforce.com/s/articleView?id=experience.rss_build_your_own_pages.htm&type=5&language=en_US)
- [Customer Account Portal](https://help.salesforce.com/s/articleView?language=en_US&id=sf.rss_customer_account_portal_pages.htm&type=5)
- [Customer Service](https://help.salesforce.com/s/articleView?id=experience.rss_napili_views.htm&type=5&language=en_US)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)

Important Catalog categories are supported only on Aura templates. Data Categories are supported only on LWR templates.

The Customer Account Portal, and Customer Service templates, require minimal setup of the Service Catalog pages and components. The pages and components are installed when you create a site and choose a template. For these templates, setup requires:

- Verification of the Service Catalog pages that are added automatically
- Configuration of the standard Search page and site navigation menu
- Optional configuration of the Home page and Service Catalog Request pages

Alternatively, for the BYO Aura template, the site installation doesn’t include the Service Catalog pages and components. You must set up all pages and configure the components.

For all templates, the site installation excludes setup of the Service Catalog Request page. This page provides a list and the record details of a user’s Service Requests using the standard Record Detail, Record List and Record Banner components from Experience Cloud. The page setup is optional based on your business needs.

Before you take the steps, review [Find Your Way Around Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_designer_ui.htm&type=5&language=en_US).

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip Deactivate your community in the administration settings of your site. Be sure to complete all steps without interruption and then publish your site to save the changes. If you stop before completing all steps, publish your changes before leaving Experience Builder. See [Publish Your Experience Builder Site Customizations](https://help.salesforce.com/s/articleView?id=experience.community_designer_publish.htm&type=5&language=en_US).

1. **[Verify the Service Catalog Pages Installation](https://help.salesforce.com/s/articleView?id=service.svc_site_verify_pages.htm&release=264.0.0&type=5)**  
    Verify that the Customer Account Portal and Customer Service templates have the Service Catalog pages set up and configured. For the BYO (Aura) template, refer to Set Up the Service Catalog Pages.
2. **[Configure the Home Page](https://help.salesforce.com/s/articleView?id=service.svc_site_home_page.htm&release=264.0.0&type=5)**  
    Your selected template contains a standard Home page that is optional to configure.
3. **[Configure the Search Page](https://help.salesforce.com/s/articleView?id=service.svc_site_search_page.htm&release=264.0.0&type=5)**  
    Configure the standard Search page and configure a search bar so your customers can search for catalog items in your site.
4. **[Set Up the Service Catalog Pages](https://help.salesforce.com/s/articleView?id=service.svc_site_pages_setup.htm&release=264.0.0&type=5)**  
    For the BYO (Aura) template, complete these steps to create and configure the Service Catalog site pages.
5. **[Set Up the Service Catalog Request Page](https://help.salesforce.com/s/articleView?id=service.svc_site_request_page_setup.htm&release=264.0.0&type=5)**  
    Create a Service Catalog Request page to let your site users view all their open service requests and their details.
6. **[Set Up Your Site Navigation Menu](https://help.salesforce.com/s/articleView?id=service.svc_site_nav_menu.htm&release=264.0.0&type=5)**  
    Add site menu tabs for the Home, Service Catalog, and Service Catalog Requests pages so users have efficient navigation and access to these resources.
7. **[Configure Aura Guest User Access](https://help.salesforce.com/s/articleView?id=service.svc_site_guest_access_aura.htm&release=264.0.0&type=5)**  
    Create a Visualforce page for your Aura Service Catalog Site so guest users have access to view and request catalog items.

#### See Also

- [_Salesforce Help_: Record Banner](https://help.salesforce.com/s/articleView?id=experience.rss_record_headline.htm&type=5&language=en_US)
- [_Salesforce Help_: Record Detail](https://help.salesforce.com/s/articleView?id=experience.rss_record_detail.htm&type=5&language=en_US)
- [_Salesforce Help_: Record List](https://help.salesforce.com/s/articleView?id=experience.rss_record_list_view.htm&type=5&language=en_US)