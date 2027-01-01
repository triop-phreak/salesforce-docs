---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86eb162df72058c84d44d6689d749189c6f7a37a2d616b768b515028bae155a9
title: Favorites Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_userdisplay_favorites_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_userdisplay_favorites_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88dbf9cd0ec312138943222e328b28097dafc4b645a190bbf7e99a062fe83797
description: Keep these considerations in mind when working with favorites.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Favorites Considerations

Keep these considerations in mind when working with favorites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- Favorites support these types of content. You can have up to 200 favorites.
    
    - Record home for standard and custom objects, including Visualforce overrides of these record views.
    - Lists
    - Dashboards
    - Reports
    - Report and dashboard folders
    - Chatter groups
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)
    
    Note You can’t favorite list views on the Reports, Dashboards, Files, and Notes tabs. You also can’t favorite Visualforce overrides of list views and individual Chatter posts.
- You can’t favorite things in setup pages, but you can still access your favorites from these areas.
- Salesforce admins can’t edit or share favorites. Only individual users can manage favorites.
- You can add favorites only for specific versions of Knowledge articles. Favorites follow these rules for Knowledge articles.
    - If the newest version is published, the favorite points to it.
    - If the favorite currently points to an older, published version, and the newest version is a draft, the favorite continues to point to the published version.
    - If no published version exists, the favorite points to the latest draft version.
    - If no published or draft version exists, the favorite points to the latest archived version.
    - If the favorite is translated, the favorite points to the user’s primary language, regardless of the language preference of the user who marked it as a favorite. If the favorite isn’t available in the user’s primary language, it points to the article’s primary language.
    - A knowledge article can have only one favorite version. If the article is already marked as a favorite and a user tries to mark another article version as the favorite, an error occurs, and the first version remains the favorite.

#### See Also

- [Create Shortcuts to Salesforce Pages with Favorites](https://help.salesforce.com/s/articleView?id=xcloud.user_userdisplay_favorites.htm&release=264.0.0&type=5 "Quickly access important records, lists, groups, and other frequently used pages in Salesforce. A favorite is similar to a bookmark in a web browser, but your favorites list is always available regardless of the browser or computer that you use to log in to Lightning Experience.")