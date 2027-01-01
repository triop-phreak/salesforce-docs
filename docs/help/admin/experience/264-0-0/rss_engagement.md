---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60b8aee0752cb1bb4ca8e94ed04b207dfbb9faa48ee4a6401bb913fb11735b66
title: Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_engagement.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_engagement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 728ab2f30a30ca1e537eb97271047446f4ff9a1660235d07453ab137e826d3f4
description: The Engagement component displays charts related to member engagement in the Chatter group.
products:
  - Experiences
release: "264"
---
# Engagement

The Engagement component displays charts related to member engagement in the Chatter group.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Beginning in Summer ’26, Chatter is turned off by default in all new orgs. For any features in these orgs that require access to Chatter functionality or the Chatter APIs, turn on Chatter by going to **Setup** | **Chatter Settings** and selecting **Enable**. For details, see [Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&type=5&language=en_US).

The Engagement component is visible only to internal users who have reporting permissions in orgs that have group engagement. External users can't see the component even with Enable report options for external users turned on. You can also choose to make the component visible only to group managers.

1. Select the **Engagement** component in the page that you’re configuring.
2. In the property editor, configure the properties for the component.
    
     
    | Property | Details |
    | --- | --- |
    | Group ID | The group’s ID. Typically, this field is populated when the page loads. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example

![Screenshot of Engagement section on a group detail page. Includes feed, membership, and summary charts.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/engagement_component.png)