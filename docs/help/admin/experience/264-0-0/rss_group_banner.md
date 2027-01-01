---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a8391b788afd7fee84f72b7694055fea7a262911f02b4bf248669cbffd7a600
title: Group Banner
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_group_banner.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_group_banner.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0e015dd08479a9bca82bc1be9d2d7441b4e0962c330300bc4e378370725eac1
description: Use the Group Banner component on custom group detail pages for your site. This component displays the group name, the group photo, the Join Group and Leave Group buttons, and other action buttons for group owners, managers, and members.
products:
  - Experiences
release: "264"
---
# Group Banner

Use the Group Banner component on custom group detail pages for your site. This component displays the group name, the group photo, the Join Group and Leave Group buttons, and other action buttons for group owners, managers, and members.

Use the Group Banner component with the Group Detail, Group Related List, Feed Publisher, and the Feed or Feed Compact components to create a custom group detail page. Creating a custom group detail page does not guarantee optimal display and responsiveness across all desktop and mobile devices. We recommend using the Group component instead, which is a single composite component that displays all of this content.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note

- Add the Add Member action to the group publisher for users to access it from the banner.
- For optimal display, choose a wide column width when using this component.

1. Select the **Group Banner** component on the page you’re configuring.
2. In the property editor, configure the properties for the component.
    
     
    | Property | Details |
    | --- | --- |
    | Group ID | The ID of the group. This value is automatically populated when the group is displayed. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample Group Banner component:

![Group banner image with the group photo and action buttons](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/group_banner.png)

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")