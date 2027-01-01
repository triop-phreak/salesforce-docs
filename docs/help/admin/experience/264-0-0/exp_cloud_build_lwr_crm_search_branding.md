---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7831e8c11d11a38847e2ef43a1fcdd55d467f571d89785067ff4e5ffb0ced760
title: Customize the Branding of the Search Results Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/exp_cloud_build_lwr_crm_search_branding.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.exp_cloud_build_lwr_crm_search_branding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4537ed63c6e5c48dc899adabfe23eb0d16102528673ce8bf7c7a07b48c47dd1c
description: Customize the branding of the Object Navigation panel, the No Results page, and Filters. You can customize the text, buttons, background, and images to fit your company’s brand.
products:
  - Experiences
release: "264"
---
# Customize the Branding of the Search Results Page

Customize the branding of the Object Navigation panel, the No Results page, and Filters. You can customize the text, buttons, background, and images to fit your company’s brand.

1. To format the page that appears when a visitor’s search doesn’t return any results, expand the **No results settings** section. You can upload a branded image to replace the default image and customize the page title and description.
    
    ![No Results configuration in Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/lwr_crm_search_no_results.png)
2. To include the user’s search term and the selected object in the title text of the No Results page, use dynamic field values.
    
    - To include the search term, enter {1} in the title.
    - To include the object that is selected, enter {0} in the title.
    
    For example, if your title text is We couldn’t find any results for {1} in {0}, and the visitor entered Oranges while searching the Account object, then the No Results text is **We couldn’t find any results for Oranges in Accounts**.
    
    ![No Results title text](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/lwr_crm_search_no_results_title.png)
3. To customize the background, text, and padding of the Object Navigation panel, expand **Object Navigation Settings** in the Results Layout properties panel.
    
    The Object Navigation Settings section is only available on desktop.
    
    ![Object Navigation Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/lwr_crm_object_nav_settings.png)
4. To customize Filter settings, buttons, texts, and branding, expand **Filter Settings** in the Results Layout properties panel.
    
    ![Filter Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/lwr_crm_search_filter_settings.png)
5. Preview and publish your site.