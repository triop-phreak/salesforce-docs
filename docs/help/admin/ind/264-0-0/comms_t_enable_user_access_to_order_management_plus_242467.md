---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0eb5568dcc27d8db98e2c3ddff466bc8bfa81bed2e3b8d6a1c2d198af4828cdc
title: Enable user access to Order Management Plus
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_enable_user_access_to_order_management_plus_242467.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_enable_user_access_to_order_management_plus_242467.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e41ab1bbd71f7344b2dd137eb8ca8bf5d20da5db2f55b50a980b5186a9dca326
description: The OMplus Enabled setting specifies if the user is synchronized to Order Management Plus. If you select OMplus Enabled, you give the user access to Order Management Plus.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Enable user access to Order Management Plus

The OMplus Enabled setting specifies if the user is synchronized to Order Management Plus. If you select OMplus Enabled, you give the user access to Order Management Plus.

Before You Begin

- Set **SuppressUsersSync** to FALSE, or leave it undefined. See [Set SuppressUsersSync to control user synchronization between Salesforce and OM Plus](https://help.salesforce.com/s/articleView?id=ind.comms_t_set_suppressuserssync_to_control_user_synchronization_between_salesforce_andom_plus_242409.htm&release=264.0.0&type=5 "Use the SuppressUsersSync custom setting to avoid product catalog synchronization for new and modified users who do not have access to Order Management Plus.").

A newly-created user should not have access to Order Management Plus. Therefore, OMplus Enabled is false by default. An additional step is required for the administrator to enable users in Order Management Plus once CME Winter 2019 is installed.

To enable user access to Order Management Plus, follow these steps:

1. From the Admin Users page, click a username. The details page for the selected user appears.
2. Click Edit and scroll down to the **OMplus Enabled** check box field. You may need to edit the layout to get this field to appear on the User page layout.
3. Click the OMplus Enabled check box, then click Save.

The user is marked for export to Order Management Plus once catalog synchronization has completed on the Vlocity XOM Administration page.

You'll need to start Synchronize Catalog with OM Plus to complete the sync for users to OM Plus. Follow the steps in [Test that user info exported from OM Standard to OM Plus](https://help.salesforce.com/s/articleView?id=ind.comms_t_test_that_user_info_exported_from_om_standard_to_om_plus_242516.htm&release=264.0.0&type=5 "After catalog synchronization is complete, you can check to see that a user has been exported to Order Management Plus.").