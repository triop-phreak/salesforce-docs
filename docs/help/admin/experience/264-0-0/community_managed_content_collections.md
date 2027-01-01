---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d041a4404fa42f14a8bc7e904b9c9c7bb26a8f6c4d4c5d4c1f772d0759962a1
title: Salesforce CMS Collections for Aura Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/community_managed_content_collections.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.community_managed_content_collections.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40a3ad90340d59a189b36d7ff833fc2f6bff71b1ae7870d037feae6e3e8fef31
description: Collections help you organize and display multiple pieces of content from your Salesforce CMS workspace on your Aura site. View, create, and edit collections in the Collections tab in the Content Management tile of your Aura site’s workspace. Create collections manually or use conditions for collections that update automatically.
products:
  - Experiences
release: "264"
---
# Salesforce CMS Collections for Aura Sites

Collections help you organize and display multiple pieces of content from your Salesforce CMS workspace on your Aura site. View, create, and edit collections in the Collections tab in the Content Management tile of your Aura site’s workspace. Create collections manually or use conditions for collections that update automatically.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura sites</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note There are two ways to create collections of CMS content.

- If you're working with an Aura site, create manual or conditional collections from the Content Management area of the Experience Workspace.
- If you’re working with an enhanced LWR site, you can create and edit CMS collections manually in the enhanced CMS workspace where your CMS content lives. For more information see [Collections in Enhanced CMS Workspaces](https://help.salesforce.com/s/articleView?id=xcloud.cms_content_collections.htm&type=5&language=en_US). You can't use this type of collection from an enhanced CMS workspace on an Aura site.

Before you can create collections, ensure that your Aura site is added as a channel to your CMS workspace or enhanced CMS workspace.

Managing and curating content isn’t always done in a straight line. For instance, you can publish several news articles in your Salesforce CMS workspace and create a complete collection containing those articles. Or you can create a CMS collection before you write content in your CMS workspace.

- Create a manual collection by adding individual CMS content items one at a time. You can add the manual collection to your Aura site, and the collection doesn’t change unless you add or remove content.
- Create conditional collections to automatically show updated CMS content on your Aura site. With conditional collections, you can create and apply filters to collect content that meets your defined criteria. For instance, you can create a collection that automatically selects new products for the month, rather than manually creating collections each month.

In your Aura site's Content Management workspace, the Collections page lists your existing collections by their title, type of content, and last modified date (1). On this page you can create a collection (2) and edit or delete collections from the row-level menu (3).

![Collections page in Content Management](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_cms_collections-managing.png)

After you create collections, you can populate your Aura site with content by using CMS Collection components in Experience Builder. Any new or updated content that meets your criteria displays automatically.

- **[Create a Manual CMS Collection for Your Aura Site](https://help.salesforce.com/s/articleView?id=experience.community_managed_content_collections_creatingnative-manually.htm&release=264.0.0&type=5)**  
    Create hand-picked static collections of Salesforce CMS content. Select and add specific content in a few clicks, and edit the collection at any time from the Content Management workspace. Create manual collections to gather CMS content items of a single content type.
- **[Edit a Manual CMS Collection in Your Aura Site](https://help.salesforce.com/s/articleView?id=experience.edit_a_manual_collection_aura.htm&release=264.0.0&type=5)**  
    Edit manual CMS Collections in Content Management to keep the content in your Aura site up to date.
- **[Create a Conditional CMS Collection for Your Aura Site](https://help.salesforce.com/s/articleView?id=experience.community_managed_content_collections_creatingnative-auto.htm&release=264.0.0&type=5)**  
    Make collections by creating filters that automatically include content that meets your defined criteria. To achieve complex and targeted results in your collection, combine several layers of filters.

#### See Also

- [Create and Manage CMS Content](https://help.salesforce.com/s/articleView?id=https://help.salesforce.com/s/articleView?id=xcloud.cms_content_create_manage.htm&language=en_US)
- [Create a Manual CMS Collection for Your Aura Site](https://help.salesforce.com/s/articleView?id=experience.community_managed_content_collections_creatingnative-manually.htm&release=264.0.0&type=5 "Create hand-picked static collections of Salesforce CMS content. Select and add specific content in a few clicks, and edit the collection at any time from the Content Management workspace. Create manual collections to gather CMS content items of a single content type.")
- [Create a Conditional CMS Collection for Your Aura Site](https://help.salesforce.com/s/articleView?id=experience.community_managed_content_collections_creatingnative-auto.htm&release=264.0.0&type=5 "Make collections by creating filters that automatically include content that meets your defined criteria. To achieve complex and targeted results in your collection, combine several layers of filters.")
- [CMS Collection](https://help.salesforce.com/s/articleView?id=experience.rss_cms_collection.htm&release=264.0.0&type=5 "Add a CMS Collection to your Aura site using the CMS Collection component in Experience Builder. If you created a collection in your Content Management Workspace, you can customize the layout on your site page. If you don’t have a collection yet, you can still add the component as a placeholder on your page.")