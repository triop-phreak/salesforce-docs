---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07bbbb7d0ba8fe4d0a44a8646d4a6e09b002bb2b9f5e8ca7c3de7abba25408c3
title: Assign Permission Sets for Analytics for Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_assign_wave_admin_perm_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_assign_wave_admin_perm_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6b54c2d033e1c0866040b6c9b0e59299d7e5e37e4a457d28c17a440a6500a56
description: Assign permission sets to give the right users access to Analytics for Health Cloud functionality.
products:
  - Health
release: "264"
---
# Assign Permission Sets for Analytics for Health Cloud

Assign permission sets to give the right users access to Analytics for Health Cloud functionality.

  
| Permission Set | Description | Role or User |
| --- | --- | --- |
| Einstein Analytics for Health Cloud Integration | Assign to the **User, Integration** user. Gives the Analytics for Health Cloud app access to your Salesforce data. | User, Integration |
| Einstein Analytics for Health Cloud Admin | Grants access to Analytics for Health Cloud functionality. | Admin |

1. From Setup, enter Permission in the Quick Find box, then select **Permission Sets**.
2. Click the permission set to assign, for example, **Einstein Analytics for Health Cloud Admin**, and then click **Manage Assignments**.
3. Click **Add Assignments**.
4. Select the users to assign this permission set, then click **Next**.
5. Click **Assign**, then click **Done**.
6. Repeat these steps for each permission set.