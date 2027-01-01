---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11fbb8c29392cd6cf64b62717e845ecfaf971f3f06de288cadab85f0b35ded50
title: Article Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_article_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_article_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3782dd02a6001f805de64df7e08fc2ca67fb758507823eeeec6d992a5998ec2
description: The Article Content component lets users view and vote on an individual article after they've selected it from search results.
products:
  - Experiences
release: "264"
---
# Article Content

The Article Content component lets users view and vote on an individual article after they've selected it from search results.

The article's title, latest revision date, and article type appear with the body of the article.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note When a user views an article that's been returned from a web search, the navigation breadcrumbs show the path to the first category associated with the article.

If you enable article voting for this component, authenticated users see a prompt to vote below each article. Logged-in users can give articles a thumbs up or thumbs down vote. If your org uses star ratings on articles, thumbs up votes are recorded as five stars and thumbs down votes are recorded as one star. Article voting is available in the Winter ‘16 and later versions of Experience Builder templates.

The user can return to the article later to view their vote, but can’t change it or see voting data from other members. You can view an article’s voting data at the top of the article in your org.

1. Select the **Article Content** component in the page you're configuring.
2. In the property editor, configure the properties for the component.
    
     
    | Property | Details |
    | --- | --- |
    | Record Id | This value is retrieved when the individual article is selected. |
    | URL Name | This value is retrieved when the individual article is selected. |
    | Show title in the article header | Select this option to show the title in the article’s header. |
    | Allow voting on articles | Select this option to let users vote on articles. This option is not selected by default. This functionality is available only in the Winter ’16 and later versions of Experience Builder templates. |
    | Show topics | Select this option to show topics associated with an article. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample Article Content component:

![Article View](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/article_view.png)

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")