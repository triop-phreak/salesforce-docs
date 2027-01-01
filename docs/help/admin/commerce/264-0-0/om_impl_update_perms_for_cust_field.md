---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b055a9c73743d6d8de8c83ecd363aba643a2546f8da70ea3df58226dfa6d221
title: Update a B2C Permission Set After Adding a Custom Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_impl_update_perms_for_cust_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_impl_update_perms_for_cust_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0fd506247be6acd39f52c2f68e420312c23af50410a6e940aeefa84198cb72e7
description: The Order Management B2C Service permission set provides access to Salesforce records. When you add a custom field to a Salesforce object, update the permission set by adding read and edit access to the new field. You also must add edit access to the permission set that provides access for your Order Management users.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Update a B2C Permission Set After Adding a Custom Field

The Order Management B2C Service permission set provides access to Salesforce records. When you add a custom field to a Salesforce object, update the permission set by adding read and edit access to the new field. You also must add edit access to the permission set that provides access for your Order Management users.

1. From Setup, in the Quick Find box, find and select **Permission Sets**.
2. Select **Order Management B2C Service**.
3. In the Apps section, click **Object Settings**.
4. Select the object that has the custom field.
5. Click **Edit**.
6. Under Field Permissions, select **Edit Access** for the custom field.
7. Click **Save**.
8. From Setup, select **Permission Sets** again.
9. Select the permission set that controls access for your Order Management users. Usually, it’s named OM Console.
10. Under Apps, click **Object Settings**.
11. Select the object that has the custom field.
12. Click **Edit**.
13. Under Field Permissions, select **Edit Access** for the custom field.
14. Click **Save**.

#### See Also

- [Implement Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_impl_intro.htm&release=264.0.0&type=5 "Order Management can run with all Commerce products. After configuration, there are some additional steps B2C Commerce orgs must take to link their stores with Order Management.")