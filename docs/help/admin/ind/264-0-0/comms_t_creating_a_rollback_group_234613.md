---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b15ff3244af469521bb736fd108a50bcd4013155d56a44f756c4da77aed2fb6c
title: Create a Rollback Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_creating_a_rollback_group_234613.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_creating_a_rollback_group_234613.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 405a829cd5e0cae8da2402f688bc7f260c48581d40184e49a587c704035189ac
description: Rollback groups help you control the order in which items are rolled back when an order is canceled. You add a rollback group to the items that might be rolled back. (That is, you do not add a rollback group to the rollback item, but to the original item.)
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Rollback Group

Rollback groups help you control the order in which items are rolled back when an order is canceled. You add a rollback group to the items that might be rolled back. (That is, you do not add a rollback group to the rollback item, but to the original item.)

For information about how rollback groups work, see [Overview of Rollback Groups](https://help.salesforce.com/s/articleView?id=ind.comms_t_overview_of_rollback_groups_234570.htm&release=264.0.0&type=5 "Rollback groups help you control the order in which items are rolled back when an order is canceled.")

To create a rollback group, follow the instructions below:

1. Navigate to the **Orchestration Item Definition Detail** page for a particular orchestration item.
2. In the **Rollback Group** field, type a name (a text string) for the rollback group, and then click **Save**.
3. Navigate to the **Orchestration Item Definition Detail** page for a different item, and type in the same group name.
    
    Items that have the same rollback group name are in the same rollback group.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    Rollback groups must contain items that are rolled out sequentially, or they won't work. For more information see [Overview of Rollback Groups](https://help.salesforce.com/s/articleView?id=ind.comms_t_overview_of_rollback_groups_234570.htm&release=264.0.0&type=5 "Rollback groups help you control the order in which items are rolled back when an order is canceled.")