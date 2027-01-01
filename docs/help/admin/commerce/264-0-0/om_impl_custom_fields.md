---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6699804e1aca2fca1623d414543136ff1ea6fc955ecbbdbd92d2f2a421704a9
title: Configure Custom Field Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_impl_custom_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_impl_custom_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a5164bd4b86a11202877db837abb7733bbf4eda835d818aaab6794ffd08fa49
description: When you add a custom field to an object for use in Order Management, Order Management users need access to that custom field. Update each permission set that includes the custom field.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Configure Custom Field Permissions

When you add a custom field to an object for use in Order Management, Order Management users need access to that custom field. Update each permission set that includes the custom field.

1. From Setup, in the Quick Find box, find and select **Permission Sets**.
2. Select the permission set that controls access for your Order Management users.
3. In the Apps section, click **Object Settings**.
4. Select the object that has the custom field.
5. Click **Edit**.
6. In the Field Permissions section, select **Edit Access** for the custom field.
7. Click **Save**.

#### See Also

- [Implement Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_impl_intro.htm&release=264.0.0&type=5 "Order Management can run with all Commerce products. After configuration, there are some additional steps B2C Commerce orgs must take to link their stores with Order Management.")