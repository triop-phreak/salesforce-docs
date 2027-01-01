---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78950858d10e530f5e149ad73428b1db496c88f4a3eb50549a2742fac090a2bc
title: Global Search Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_search_global.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_search_global.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be9ab014faad0b593a2bb68913015b94640c72bc2d7ecd6798b9c253abdc1c5d
description: The Global Search Results component displays search results from across the site. The results shown are based on search terms entered in the Search Publisher and can be displayed in one list or in multiple tabs.
products:
  - Experiences
release: "264"
---
# Global Search Results

The Global Search Results component displays search results from across the site. The results shown are based on search terms entered in the Search Publisher and can be displayed in one list or in multiple tabs.

1. Select the **Global Search** component.
2. In the property editor, configure the properties for the component.
    
     
    | Property | Details |
    | --- | --- |
    | Search Term | The system supplies this search term to search across the site. |
    | Show the All results tab | To show search results in one list under All, check the box. |
    | Allow search results filtering | To allow search result filtering, check the box. |
    | Object | Add or remove tabs to customize which lists search results are displayed in. |
    | Publically Available | To make the object publicly available for all users, including Guest users, check the box. |
    | Show search results from all feeds, including questions, posts, and comments | For Discussions objects only. To show expanded search results from all Chatter feeds, check the box. Search results from all feeds use the expanded feed, rather than the compact feed. |
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_important.png)
    
    Important
    
    To allow your users to find a custom object’s records when they search, in Salesforce setup create a custom tab set to Default On or Default Off. Creating a custom tab enables the custom object's **Allow Search** setting.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note To see results from all feed types in a site (including questions and posts on records), select the **Show search results from all feeds, including questions, posts, and comments** option on the Discussions tab.

Global Search Results shown in the site:

![Global Search Results component used in the community](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/rss_networks_global_search.png)

With global search from your internal org, you can get uneven results when searching for a site User record. Here’s why and what you can do about it. Each site has a unique network ID. When you create a site user through **Contact record** | **Create External User**, the new User record is assigned to a site's network ID.

Global search looks for records in the internal org, which has a different network ID than the site. A global search doesn't search inside sites. Since the User record is associated with a site network ID, global search doesn't return results for that record.

The workaround is to create User records in the internal org, and then associate the records to a site. You can associate an internal User record to a site by linking the internal record to a Contact record. After you forge the link, you can find the User record through global search. The User record's network ID is now associated with the internal org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note In a B2B Commerce store, when configuring the types of results to return with a Global Search, don't include Product2 type objects. Global Search doesn't respect the store's user entitlements. So buyers could see products that they're not entitled to see. The Results Layout component respects user entitlements. You can use Results Layout for products and Global Search for things like cases, articles, and feeds.

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")
- [How Search Crowding Affects Search Results](https://help.salesforce.com/s/articleView?id=ai.search_crowding_considerations.htm&type=5&language=en_US)