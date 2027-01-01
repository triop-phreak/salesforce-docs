---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0093a92db99a7a5d4f83471501f4b1dd4d9c6258dfd0b1dce77dd0ca51721fe
title: Create a Group with an Expected Member Count (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_create_a_group_with_an_expected_member_count_56253.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_group_with_an_expected_member_count_56253.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09354843a2a90dbd28a10a25ea6af96a403262fea100329555161f4d9720b810
description: Sometimes, a sales agent isn't sure of the details of the quote members or order members that will be part of a group or a sales agent may not want to specify them at all. In such cases, a sales agent can create a group with an expected member count. A sales agent can perform all operations on this group, as they would on any other existing group.
products:
  - Communications
release: "264"
---
# Create a Group with an Expected Member Count (Managed Package)

Sometimes, a sales agent isn't sure of the details of the quote members or order members that will be part of a group or a sales agent may not want to specify them at all. In such cases, a sales agent can create a group with an expected member count. A sales agent can perform all operations on this group, as they would on any other existing group.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

As a sales agent, perform the following steps to create a group with an expected member count:

1. Go to the enterprise quote or enterprise order that you want to work on.
    
    You can create or reopen an enterprise quote. You can also create or reopen an enterprise order.
2. On the enterprise quote page or enterprise order page, go to the Subscriber tab or the Location tab.
3. Ensure that no quote members or order members are selected, and click Create Group.
4. In the Add to Group dialog box, enter a unique Group Name and an Expected Member Count.
    
    Ensure that the value you enter in Expected Member Count is greater than zero.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note
    
    The Expected Member Count value denotes the number of expected/actual quote members or order members that you can add to this group. You can also edit Expected Member Count.
5. Click **Save**.
6. To view the group that you've created, in the View By dropdown menu, select **Custom Group**.
    
    For example, suppose you create a group with Group Name as "New Employees" and Expected Member Count as 5. Then this group appears in the form of New Employees(0) --> (5). This representation implies that the number of actual members in this group is zero, and the number of expected members is 5.
    
    ![Custom Group showing New Employees(0) --> (5).](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/new_expected_group.png)
7. If you want to edit the expected member count, click the edit icon ![Edit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/edit_icon.png) next to the group name and enter the new value. Click the tick-mark icon ![Green check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/tickmark_icon.png) to save it.
    
    ![New Employees custom group](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/edit_expected_member_count.png)
8. You can add members to this group as and when you add them to the quote or order, or you can add existing quote members or order members to it. You can add subscribers or locations to a group that you may have created with an expected member count:
    1. On the enterprise quote page or enterprise order page, go to the Subscriber tab or the Location tab.
    2. Select the checkbox for each subscriber or location or group that you want to add to the group. If you select a group, all entries in that group are selected.
    3. Click **Add to Group**.
    4. Select the custom group, and click **Save**.
        
        For example, suppose you add 2 members to a group with Group Name as "New Employees" and Expected Member Count as 5. Then the group appears as New Employees(2) --> (5).
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
        
        Note This group has a total Expected Member Count of 5. It contains 2 actual members and 3 expected members. If you assign an offer to this group and click Create Order, then 5 suborders are created. Here, 2 suborders are associated with existing or new service accounts and 3 suborders are associated with the existing business account.
        
        ![Custom group showing New Employees(2) --> (5).](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/expected_added_members.png)