---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 931183c55bf2640ca4ec6142bb5a075ca334d644aaf34470a58601370edca013
title: Related Articles List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_related_articles.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_related_articles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efd3ce2c98f48e0ff77356af39a01c77ebbb396bfafe9a6f14281b4f9f91e2ac
description: The Related Articles List component displays the articles related to the article the user is viewing.
products:
  - Experiences
release: "264"
---
# Related Articles List

The Related Articles List component displays the articles related to the article the user is viewing.

In the Page Editor, you can configure the Related Articles List component on the Article Detail page.

The component can occasionally be empty. For example, if there aren't any articles related to the current article, or if the current article was published in the last 24 hours, no related items populate the component.

1. Select the **Related Articles List** component.
2. In the property editor, configure the properties for the component.
    
     
    | Property | Details |
    | --- | --- |
    | Number of Articles | Enter the maximum number of articles to display in the list. You can display up to 10 articles. The default value is 5. |
    | Title | Enter a title for the list of related articles. The default text is Related Articles. |
    | Show Views | Select to show the number of times an article is viewed ![View count icon and count](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/view_count.png). Clear to hide the view count. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample Related Articles List component:

![Related Articles List page element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/related_articles.png)

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")