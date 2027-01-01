---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9e25c320aa3fd6f3036025553fe2ca756f7896062e60a5bfaf44f5a2f4f45f7
title: Give Order Management B2C Service Permission Set Access to Inventory Objects and Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/oci_impl_give_b2c_perm_set_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.oci_impl_give_b2c_perm_set_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4fb1455a35c3c8e777a07748cb6661a1249c7716021914ab011cac4b8073fb9
description: If you use Salesforce Order Management and B2C Commerce, give the Order Management B2C Service permission set access to the inventory objects and fields.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Give Order Management B2C Service Permission Set Access to Inventory Objects and Fields

If you use Salesforce Order Management and B2C Commerce, give the Order Management B2C Service permission set access to the inventory objects and fields.

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Select **Order Management B2C Service**.
3. In the Apps section, click **Object Settings**.
4. Select **Order Products**.
5. Click **Edit**.
6. In the Field Permissions section, find Reserved at Location and select its **Edit Access** checkbox.
7. Click **Save**.
8. From the objects dropdown, select **Location Group Assignments**.
9. Click **Edit**.
10. In the Object Permissions section, select all of the checkboxes.
11. Click **Save**.
12. From the objects dropdown, select **Location Groups**.
13. Click **Edit**.
14. In the Object Permissions section, select all of the checkboxes.
15. Click **Save**.
16. From the objects dropdown, select **Locations**.
17. Click **Edit**.
18. In the Object Permissions section, select all of the checkboxes.
19. Click **Save**.