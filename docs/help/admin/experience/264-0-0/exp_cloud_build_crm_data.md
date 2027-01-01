---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ea6276304e73e0994efb1c045d1b3e9a99f2036e7e002db22787745b69ff192
title: Add Salesforce CRM Data to LWR or Aura Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/exp_cloud_build_crm_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.exp_cloud_build_crm_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9445be7467a88a6f57da947343e1bfef2095f88ebe0feb53c2cd193a4bcfba36
description: To help your users, customers, and partners accomplish more, share Salesforce CRM data on your Experience Builder site. Aura and LWR sites have different tools for displaying CRM data.
products:
  - Experiences
release: "264"
---
# Add Salesforce CRM Data to LWR or Aura Sites

To help your users, customers, and partners accomplish more, share Salesforce CRM data on your Experience Builder site. Aura and LWR sites have different tools for displaying CRM data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR and Aura sites</a></td></tr></tbody></table>

Always keep your critical data secure and share only the data that you want users to see and access. For more information, see [Sharing CRM Data in an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_sharing_CRM_data_cheatsheet.htm&release=264.0.0&type=5 "Sharing CRM data in an Experience Cloud site can seem like a daunting task. You need to consider the various layers of sharing data in an internal Salesforce org, and then add the extra security layers included in a portal or community implementation. Here’s a cheat sheet of all the resources you need when setting up data sharing for your Experience Cloud site.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Not sure which site template or framework you’re using? Go to the All Sites list in the Digital Experiences app, and view the Template and Framework columns. You can see an ![Enhanced badge](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/enhanced_icon.png) badge beside enhanced LWR sites in the Framework column.

The tools for sharing CRM Data on your Experience Builder site depend on whether you’re building an Aura or LWR site.

- For Aura sites, share CRM data by using Content Management in Experience Workspaces and Experience Builder. In Content Management, add CRM Connections, and create and manage CRM Collections. With CRM Collections, you can display object data on your site in a cohesive package with customizable list views. In Experience Builder, add data to object pages by using CMS components such as CMS Collection.
- For LWR sites, share CRM data by using Experience Builder. In Experience Builder, you add CRM data to your site using data-binding components such as Banner, Card, Grid, Overlap, and Tile.

- **[Show CRM Data in Your Aura or LWR Site Using Object Pages](https://help.salesforce.com/s/articleView?id=experience.community_builder_page_type_object.htm&release=264.0.0&type=5)**  
    In Aura and LWR sites, you can use object pages to show CRM data. Object pages include a record detail page, a record list page, and a related list page. Each page provides different views and details about object data.
- **[Show Record Lists in Your Aura or LWR Site Using Navigation Menus](https://help.salesforce.com/s/articleView?id=experience.community_designer_create_record_list.htm&release=264.0.0&type=5)**  
    Create record list views for objects such as accounts, cases, contacts, and custom objects, and link to them from your site’s Navigation Menu or Tile Menu components.
- **[Bind Data to CRM Record Detail Pages in Your LWR Site](https://help.salesforce.com/s/articleView?id=experience.networks_data_binding_crm_data.htm&release=264.0.0&type=5)**  
    Data-bound components used on CRM record detail pages automatically populate with content saved in Salesforce CRM data in records. Map fields in the component property panel to fields in the CRM records.
- **[Add Salesforce CRM Data to Your Aura Site](https://help.salesforce.com/s/articleView?id=experience.networks_aura_crm_data.htm&release=264.0.0&type=5)**  
    Enable your users to do more when you share Salesforce CRM data in your Aura site. Create CRM collections in the Content Management Workspace, and customize how your CRM data appears on your site using Experience Builder.
- **[External Data Sources in Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.community_builder_external_data_sources.htm&release=264.0.0&type=5)**  
    Use Salesforce Connect and Salesforce Files Connect to access external data and content stored outside of your Salesforce org from your site.