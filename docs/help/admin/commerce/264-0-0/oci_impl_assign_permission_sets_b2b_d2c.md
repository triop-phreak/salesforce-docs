---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e5ece6a0f96a1cb9bb47f1e34b2ffd24416c1b3e2a60860d7101372aa1ca069
title: Assign Permission Sets in Omnichannel Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/oci_impl_assign_permission_sets_b2b_d2c.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.oci_impl_assign_permission_sets_b2b_d2c.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df8d00c490a3d782be88aa1e26b173bd0aaf8861318998f34cc0581f57c1d4e4
description: There are three permission sets in Omnichannel Inventory, the inventory manager, the retail manager, and the merchandiser. The inventory manager has the widest range of access, including read and write permisssion to both inventory and location management. The retail manager has read and write permission to inventory data. The merchandiser only has read permission to inventory data.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Assign Permission Sets in Omnichannel Inventory

There are three permission sets in Omnichannel Inventory, the inventory manager, the retail manager, and the merchandiser. The inventory manager has the widest range of access, including read and write permisssion to both inventory and location management. The retail manager has read and write permission to inventory data. The merchandiser only has read permission to inventory data.

Further customize the Omnichannel Inventory personas by modifying their permission sets.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-inv_omnichannel_inventory-264-0-0-production-enus/43699e0f-a394-4b55-a1eb-072df389499a/images/icon_note.png)

Note All Order Management permission sets grant full access to Omnichannel Inventory. If you want to limit a user’s access to Omnichannel Inventory, modify their Order Management permissions to prevent unexpected access.

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Select an Omnichannel Inventory permission.
3. Click **Manage Assignments**.
4. Click **Add Assignments**.
5. Select the checkbox next to each user that you want to have the permission set.
6. Click **Assign**.
7. Click **Done**.