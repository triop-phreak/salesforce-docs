---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3700f0a4d3d91776dc71db683391bda764da9cf35a22dbb9f86e2989d97282e4
title: Knowledgeable People
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_knowledgeable_people.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_knowledgeable_people.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95c7e889157a4a7cb98da91d6706d09d366bb1ab6ae4387ba89704e302a20a1e
description: Highlight topic experts so the site can direct questions straight to them. The Knowledgeable People component displays up to five experts, chosen based on factors such as best answers, mentions, or likes on questions and posts.
products:
  - Experiences
release: "264"
---
# Knowledgeable People

Highlight topic experts so the site can direct questions straight to them. The Knowledgeable People component displays up to five experts, chosen based on factors such as best answers, mentions, or likes on questions and posts.

In the Page Editor, you can configure the Knowledgeable People component on Topic View pages.

1. Select the **Knowledgeable People** component.
2. In the property editor, configure the properties for the component.
    
     
    | Property | Details |
    | --- | --- |
    | Title | Enter a title for the component. The default text is Knowledgeable People. |
    | Topic ID | The default entry, {!topicId}, displays unique knowledgeable users for each topic. To instead display knowledgeable users based on a specific topic, enter the topic ID. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example

![Knowledgeable People component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/knowledgeable_people_communities.png)

For sites created in Spring ‘15 or earlier, complete these steps to add the Knowledgeable People component:

- From the site, click ![Community management gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/communities_gear_16x16.png) in the global header.
- Click **Administration** | **Preferences**, and select **Enable knowledgeable people on topics**.
- Click **Administration** | **Pages**, and go to Site.com Studio.
- In the Site Pages section, double-click the **main** page.
- In the Views tab at left, double-click **Customer Service Topic View**.
- Click the Page Elements tab ![Page Elements tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/siteforce_icon_pageitems.png), and search for the Knowledgeable People component.
- Right-click the component, and place it in the `div.cSecondaryContent` section.

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")