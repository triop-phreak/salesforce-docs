---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd90d28127226777f8c13b4e774d60d8830a170e6bf934edd2aa70ec024a8693
title: Group Detail
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_group_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_group_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8ff6fb6f19eeab979b36b1fd74df35cb4796d4b5f3a0226c362d8d71af859b7
description: Use the Group Detail component on custom group detail pages for your site. This component displays the content from the group description and information fields along with the name of the group owner.
products:
  - Experiences
release: "264"
---
# Group Detail

Use the Group Detail component on custom group detail pages for your site. This component displays the content from the group description and information fields along with the name of the group owner.

Use the Group Detail component with the Group Banner, Group Related List, Feed Publisher, and the Feed or Feed Compact components to create a custom group detail page. Creating a custom group detail page does not guarantee optimal display and responsiveness across all desktop and mobile devices. We recommend using the Group component instead, which is a single composite component that displays all of this content.

1. Select the **Group Detail** component on the page you’re configuring.
2. In the property editor, configure the properties for the component.
    
     
    | Property | Details |
    | --- | --- |
    | Group ID | The ID of the group. This value is automatically populated when the group is displayed. |
    | Header label | The label for the group details section. Affects both the desktop and mobile view. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample Group Detail component:

![Group Detail component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/group_description.png)

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")