---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2f50716924ed7d0e026040d6129ab64cda5ff23bc333f322fac39c27fb0c210
title: Work with Groups in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_work_with_groups_in_enterprise_salesmanagement_56152.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_work_with_groups_in_enterprise_salesmanagement_56152.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b04b74631b5fe7b5c0cdc02ca4c2637f13be11e67aaa03b94de0f68944073a9a
description: A group is a named set of locations and subscribers that you can use to manage large numbers of quote line items or order line items in an enterprise quote or enterprise order. Using groups is useful when you have a large number of locations or subscribers for whom you want to place identical offers.
products:
  - Communications
release: "264"
---
# Work with Groups in Enterprise Sales Management (Managed Package)

A group is a named set of locations and subscribers that you can use to manage large numbers of quote line items or order line items in an enterprise quote or enterprise order. Using groups is useful when you have a large number of locations or subscribers for whom you want to place identical offers.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

Your Enterprise Sales Management org comes with a set of default groupings for locations and subscribers. You can create custom groupings to suit your requirements. For example, you could create a subscriber group for executives or a location group for offices in a certain region.

Each quote member or order member can be part of only one custom group. For example, a subscriber can't be part of a management group as well as part of an executive leadership group. This ensures that you don't accidentally order multiple overlapping products for the same quote member or order member in different groups.

Groups make it easy for you to manage quotes and orders where you need to allocate specific products to multiple quote members. Working with groups allows you to:

- Add a list of subscribers or locations to a single group
- Apply specific offer configurations to multiple members at one time
- Regroup members, if required

Working with groups doesn't allow you to customize products for individual group members. If you need to assign MSISDNs to subscribers, for example, you can't do this with groups.

You have an ideal scenario to use groups in an enterprise quote or enterprise order if you can create groups that contain a large number of members and you are confident that you won't need to customize products for specific members in a group. Groups are desegregated into members only at the end of the quote or order, so you don't have the flexibility to go in and edit the line items for individual group members.

For example, if you have five members in a group, and your product breaks down into five line items, the quote contains only five line items, as a single quote line item applies to all the members of the quote group.

On the other hand, if you want the flexibility of customizing line items for individual members, don't add those members to a group. This is easiest when you are dealing with a smaller number of quote members or order members.

For example, iIf you have five members, and your product breaks down into five line items, the quote contains 25 line items, one for each member. It might not seem like much, but with larger quotes this number can grow very quickly.

- **[Create Groups in Enterprise Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_groups_in_enterprise_salesmanagement_56170.htm&release=264.0.0&type=5)**  
    After you add a list of locations or subscribers to an enterprise quote or enterprise order, you can organize locations and subscribers into groups.
- **[Create a Group with an Expected Member Count (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_group_with_an_expected_member_count_56253.htm&release=264.0.0&type=5)**  
    Sometimes, a sales agent isn't sure of the details of the quote members or order members that will be part of a group or a sales agent may not want to specify them at all. In such cases, a sales agent can create a group with an expected member count. A sales agent can perform all operations on this group, as they would on any other existing group.
- **[Modify a Group in Enterprise Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_modify_a_group_in_enterprise_salesmanagement_56341.htm&release=264.0.0&type=5)**  
    After you create a group, you can continue to work with the group by adding and removing members. For example, if you add new locations or subscribers in the enterprise quote or enterprise order, or if you need to expand or reduce the scope of a group.
- **[Remove a Group in Enterprise Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_remove_a_group_in_enterprise_salesmanagement_56419.htm&release=264.0.0&type=5)**  
    Sometimes, you no longer need a particular grouping. In this case, you want to remove a group and have the group members remain ungrouped in your view of custom groups. Or you moved group members from one group to another, resulting in an empty group. In either case, you can remove the group.