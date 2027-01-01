---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aedd9cf9fdc8f47611aca34ce34fcdebfcb7b986316c3528f7e0f85a01d33afd
title: Breadcrumb
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_breadcrumb.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_breadcrumb.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9341a30986bab11bef23f3a0d2bb46f99f39e53ce4f571bf76edb745c3098827
description: Use the Breadcrumb component in an Experience Builder site template on topic, article, or feed detail pages to let your customers easily navigate back to parent or grandparent topics.
products:
  - Experiences
release: "264"
---
# Breadcrumb

Use the Breadcrumb component in an Experience Builder site template on topic, article, or feed detail pages to let your customers easily navigate back to parent or grandparent topics.

1. Select the **Breadcrumb** component in the page you’re configuring.
2. In the property editor, configure the properties for the component.
    
     
    | Property | Details |
    | --- | --- |
    | Unique Name or ID | Use {!topicID} on topic pages, {!feedItemID} on question or feed item pages, and {!urlName} on article pages. |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note While topics reside in a fixed hierarchy, articles and feeds can be assigned to multiple topics at once. When an article or feed is assigned to a multiple of topic hierarchies, the Breadcrumb component shows topics that are the most discussed in a site.
    
    Breadcrumbs don’t appear on top-level topic pages.

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")