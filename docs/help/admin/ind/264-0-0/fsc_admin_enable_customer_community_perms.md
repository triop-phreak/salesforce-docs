---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ce95bff00af5cbe3321d91e6e9d1653134c12fb5772d53b66002eb4f1d08d00
title: Enable Customer Community Permissions to Access Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_enable_customer_community_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_customer_community_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2082b36a7eb2c76a88146add72aa8d3cdb2eeb706bbdca8626d397ee1024be14
description: Enable the Customer Community Read Only permission set to provide the permissions and field-level security settings that customer site users need to access Financial Services Cloud.
products:
  - Financial Services
release: "264"
---
# Enable Customer Community Permissions to Access Financial Services Cloud

Enable the Customer Community Read Only permission set to provide the permissions and field-level security settings that customer site users need to access Financial Services Cloud.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Community user profiles are used in Experience Cloud sites.

Follow these steps to enable the Customer Community Read Only permission set:

1. From Setup, enter Manage Users in Quick Find, then select **Users**.
2. Select a user name.
3. Select the **Permission Set Assignments** related list.
4. Click **Edit Assignments**.
5. Select **Customer Community Read Only** in Available Permission Sets and add it to Enabled Permission Sets.
6. Save your changes.

.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_tip.png)

Tip To assign permission sets to multiple users, from Setup, enter Permission Sets in Quick Find, then select Permission Sets and then select the relevant permission set. When you’re ready to assign the permission set to customer site users, select Manage Assignments.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note You can’t edit the Customer Community Read Only permission set. If you want to grant additional permissions, create a new permission set and use it with the Customer Community Read Only permission set; any future upgrades to the out-of-the box permission set is applied. If you want to remove permissions, clone the Customer Community Read Only permission set and then make the required changes.