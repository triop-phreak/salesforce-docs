---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc33c8cba73c95c748928eadbcec35c75e604b127251a35d5a82f34c35f14d6c
title: Configure the CRM Search Results Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/exp_cloud_build_lwr_crm_search_results_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.exp_cloud_build_lwr_crm_search_results_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a5eb66d23b9ed858957b0d387a25a02a1c5c498cc4aa85e719c667599a845f2
description: Set up and configure LWR search components to customize how your site is searched. The Search Bar component displays a field where visitors enter search terms. The Results Layout component displays the search results for your site.
products:
  - Experiences
release: "264"
---
# Configure the CRM Search Results Page

Set up and configure LWR search components to customize how your site is searched. The Search Bar component displays a field where visitors enter search terms. The Results Layout component displays the search results for your site.

1. Go to your site’s Search Results page in Experience Builder.
2. From the Components panel, drag the **Search Bar** component onto the header section of the page.
    
    When you add the component to the header section, CRM search is available across all site pages.
3. Drag the **Results Layout** component from the Components panel onto the page. To open the component’s properties panel, select the component on the canvas.
4. From the properties panel, click **Results Source**, and then select **CRM Object**.
    
    ![Results Layout properties panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/lwr_search_crm_source.png)
5. To update the existing search configuration for the site you are on, click **Search Configuration (Beta)** and then select **Customize Search** from the dropdown menu.
    
    When you select Customize Search, you can update the current search configuration for the site you are on. The dropdown also displays saved search configurations that can be applied to your site.
6. To add objects to the existing search configuration, in the **Objects Included in Search** section, click **Add**.
    
    The Accounts object is automatically included in Search.
    
    ![Objects Included in Search section](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/lwr_search_results_layout_add_object.png)
7. To make an object searchable by guest users, click the object to open the Edit Tab Properties menu. Select the **Publicly available** checkbox, and save your changes.
    
    ![Publicly available checkbox](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/publicly_available.png)
8. The order that objects are listed in under Objects Included in Search is how they appear in the left navigation panel on the search page. Drag objects up or down to arrange them in the order that you want them to appear.
9. To remove an object from the Search Results layout, click the **X** on an object tile.
10. Set up an object detail page for each object that you added to the search results layout.
    
    See [Create Custom Site Pages with Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_builder_create_page.htm&release=264.0.0&type=5 "To extend your Experience Builder template, create custom site pages. To get the most from your Salesforce data, add custom record detail, list, and related list pages. To display individual pieces of content along with any combination of components, use CMS content pages.").
11. Select the object detail page from Pages, then drag the **Record Detail (Beta)** component onto the page.
    
    This component displays a Salesforce object’s record information on the object page.
12. To update the fields that appear in the Search Layout of the object:
    1. Go to Setup, and in the Quick Find box of Object Manager enter the object name.
    2. Select the object and then select **Search Layouts**.
    3. Click the down arrow next to the site name and click **Edit**.

To ensure that guest users can view CRM Object search results, check these settings.

- In **Workspaces** | **Administration** | **Preferences**, select **Allow guest users to access public APIs**.
- In Experience Builder, grant read access to the guest user profile for each applicable object. See [Configure the Guest User Profile](https://help.salesforce.com/s/articleView?id=platform.rss_config_guest_user_profile.htm&type=5&language=en_US).
- Create a sharing rule for each object record that you want to share with your users.