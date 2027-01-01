---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ee10ab46222c60d3504594793e7d33e1d30f08c414bddde1dbe1e5627e0e407
title: Create and Save Search Configurations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/exp_cloud_build_lwr_crm_search_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.exp_cloud_build_lwr_crm_search_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 184b9866365f125bc5ad13740cbd935bd6316f5cf0911f2dad9cf188774400f7
description: To make search results from LWR sites more relevant to your site, create a search configuration in Search Manager. You can filter out fields that you don’t need. After you save your configuration, it can be applied to multiple sites, simplifying the process of creating search configurations.
products:
  - Experiences
release: "264"
---
# Create and Save Search Configurations

To make search results from LWR sites more relevant to your site, create a search configuration in Search Manager. You can filter out fields that you don’t need. After you save your configuration, it can be applied to multiple sites, simplifying the process of creating search configurations.

1. To create a search configuration that can be applied to multiple sites, click **Search Manager**.
    
    Salesforce redirects you to the Search Manager configuration page.
    
    ![Search Manager link](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/lwr_crm_search_manager.png)
2. In the Search Configuration section, click **New**
3. Create a name for your search configuration and then select the **LWR Experience Sites** channel. Click **Continue**.
4. From the New Search Query Configuration box, move the objects to include in your search from the Available Objects panel to the Selected Objects Panel. Click **Save and Continue**.
    
    ![Search Manager object configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/lwr_crm_search_config_objects_ga.png)
5. To designate which fields are searchable, click the object and then select the **Field Searchability** tab.
    
    ![Field Searchability page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/lwr_crm_field_searchability.png)
6. To exclude a field from Search, click the down arrow and select **Exclude from Search**.
    
    Fields with a lock next to them can’t be excluded from Search.
7. To control which field values appear in your search, select the **Rules** tab. Select the field you want to filter on and the criteria it must meet to be included in your search.
    
    For example, if you only want escalated cases to appear in your search, select the Case object and create a rule where Status equals Escalated.
    
    ![Search Manger field rules](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/lwr_crm_search_field_rules.png)
8. Save your configuration.

After you save the configuration, it appears in the dropdown menu of Search Configuration (Beta) in the Results Layout properties panel and can be applied across multiple sites.

When you apply a saved configuration to your sites, the objects added automatically appear in your new site.

![Saved search configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/lwr_crm_search_config_saved_ga.png)