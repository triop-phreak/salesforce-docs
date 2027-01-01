---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56deb68a01f098cfd4d75fd0b832f5a0fa668bc5b9d09c90d823767910caec3d
title: User Profile Stats
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_user_profile_statistics_napili.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_user_profile_statistics_napili.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1d5a95e4fa8f53d0b4a90a4f499596b5b2d35e8d0b12e6afa9fd6c6f4be9c67
description: The User Profile Stats component displays many of the user’s Chatter statistics for the community. Stats include the number of posts and comments made, likes received, followers, and people they’re following.
products:
  - Experiences
release: "264"
---
# User Profile Stats

The User Profile Stats component displays many of the user’s Chatter statistics for the community. Stats include the number of posts and comments made, likes received, followers, and people they’re following.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Beginning in Summer ’26, Chatter is turned off by default in all new orgs. For any features in these orgs that require access to Chatter functionality or the Chatter APIs, turn on Chatter by going to **Setup** | **Chatter Settings** and selecting **Enable**. For details, see [Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&type=5&language=en_US).

The user statistics that appear in the User Profile Stats component are visible to all members of the community. This visibility lets community members see how active other members are.

1. Select the **User Profile Stats** component on the page.
2. In the property editor, configure the properties for the component.
    
     
    | Property | Details |
    | --- | --- |
    | User ID | Don’t update this field. The system supplies this value. |
    | User Stats Title | Title of the component. The default value is Influence. |
    | Display Reputation | To display the reputation level, check the box. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample User Profile Stats component:

![User Profile Stats menu on user profile](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/networks-user-profile-stats.png)

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")