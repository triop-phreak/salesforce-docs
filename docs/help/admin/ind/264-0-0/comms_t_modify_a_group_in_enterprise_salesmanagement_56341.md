---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20ae9a54d707d486fcf9a62157352b636a1fbb2390440b2a6b188fd646b133d9
title: Modify a Group in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_modify_a_group_in_enterprise_salesmanagement_56341.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_modify_a_group_in_enterprise_salesmanagement_56341.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42828d16f0e34bfe56b5d5f65eea127291587058fdb6110a76a23c029e1b2bff
description: After you create a group, you can continue to work with the group by adding and removing members. For example, if you add new locations or subscribers in the enterprise quote or enterprise order, or if you need to expand or reduce the scope of a group.
products:
  - Communications
release: "264"
---
# Modify a Group in Enterprise Sales Management (Managed Package)

After you create a group, you can continue to work with the group by adding and removing members. For example, if you add new locations or subscribers in the enterprise quote or enterprise order, or if you need to expand or reduce the scope of a group.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

For example, if you have a group of subscribers that is comprised of upper management and another group for executives, you might want to move subscribers with the title Senior Director from one group to another. You can do this by modifying a group.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note

You can't modify a default group. You can modify only custom groups. Default groups get updated automatically when you update a quote member's or order member's details. You can also modify groups with an expected member count.

Perform similar steps to modify groups of locations.

1. On the enterprise quote page or enterprise order page, go to the Subscriber tab.
2. If you want to view subscribers by groups, select the grouping you want. If you select **Custom Group**, you can see how your group members are assigned to various custom groups. Members who aren't part of a custom group are listed under No Group. If you want to view members without grouping, in **Group by**, select **No Grouping**.
3. Select the subscribers that you want to add. You can select subscribers either individually or by group. For example, you can use one of the default groups to view subscribers grouped by title, state, last name and so on. Or you can use a custom group - that is, a group that you've created. In the example used above, let's say you have grouped Senior Directors in a custom group. Select that group. All members of the group are selected and the total number of members selected is updated.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_tip.png)
    
    Tip
    
    When you select members from a custom group and add them to another group, they'll be moved out of their current group, so you don't have to worry that members might inadvertently end up in multiple custom groups. If you move all the members of one group into another group, then one group will have no members. That's fine, you can either remove the group or add members to it later.
    
    However, if you add members from a default group to a custom group, they aren't removed from the default group. You also can't add members to a default group.
    
    As soon as you select a member or group, the available actions are displayed.
4. Click **Add to Group**. Select the group that you want to add the selected members to, or create a new group if required. Then click **Save**.
5. Remove subscribers from a group.
    1. On the enterprise quote page or enterprise order page, go to the Subscriber tab.
    2. In **Group by**, select **Custom Group**.
        
        If you specify **No Grouping** in **Group by** , you can directly select the subscriber that you want to remove from a group. However, it's recommended that you select **Custom Group**. This allows you to see which groups each subscriber belongs to.
    3. Select the subscribers that you want to remove from a group. If required, you can select entire groups as well. All the members of the group are selected.
        
        As soon as you select a member or group, the available actions are displayed.
    4. Click **Remove from Group**.
        
        The selected members are moved to the No Group list. If you selected all the members of a group, the group is left with no members. You can either remove the group or add members to it later.