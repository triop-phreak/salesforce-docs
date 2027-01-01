---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6734115ceda6575c007248f1991691dcf46e4388d93774f1ef7c9b30f94d505a
title: Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ad6ebcf25b053db2d3c01d7f0375e7d0cca837fc27cd06dc2a0146fc910dc04
description: The Group component displays all the content in a group using a single composite component. It includes the group banner, which includes the member and owner actions, the group feed, description, and related lists (group members and files).
products:
  - Experiences
release: "264"
---
# Group

The Group component displays all the content in a group using a single composite component. It includes the group banner, which includes the member and owner actions, the group feed, description, and related lists (group members and files).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Beginning in Summer ’26, Chatter is turned off by default in all new orgs. For any features in these orgs that require access to Chatter functionality or the Chatter APIs, turn on Chatter by going to **Setup** | **Chatter Settings** and selecting **Enable**. For details, see [Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&type=5&language=en_US).

When you add groups to your site navigation menu, clicking the Groups item directs site members to a list of groups. Clicking a group in the group list loads the Group Detail page, which uses this component by default.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note

- Add the Add Member action to the group publisher for users to access it from the banner.
- For optimal display, choose a wide column width when using this component on a custom page.

1. Select the **Group** component on the page you’re configuring. By default, this component is on the Group Detail page. You must have at least one group in your site to view the Group Detail page and modify its components.
2. In the property editor, configure the properties for the component.
    
     
    | Property | Details |
    | --- | --- |
    | Group ID | The ID of the group. This value is automatically populated when the group is displayed. |
    | Feed Tab Label | The label used for the group feed tab on mobile devices. The default text is Feed. The label you specify here doesn’t affect labels on desktop browsers. |
    | Details Tab Label | The label used for the group details tab on mobile devices. The default text is Details. The label you specify here doesn’t affect labels on desktop browsers. |
    | Related Tab Label | The label used for the related lists tab on mobile devices. The default text is Related. The label you specify here doesn’t affect labels on desktop browsers. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_warning.png)

Warning Avoid spamming new group members in a community, especially if you are adding group members en masse. Deselect the following org-wide Chatter email notifications: **Allow Emails** and **Allow Posts via Email**. Access these settings by searching Email Settings in the Quick Find search box in Salesforce Setup.

Sample Group component:

![Group component on group detail page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/group_component.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note The Group component is optimized to be responsive across all devices. If you want more control over the placement of group content, you can use separate components to create a custom layout. Use the Group Banner, Group Detail, Group Related List, Feed Publisher, and the Feed or Feed Compact components to create a custom group page. However, creating a custom group page does not guarantee optimal display and responsiveness across desktop and mobile devices.

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")