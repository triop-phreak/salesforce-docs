---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf098865d261180959970a2a57a6cc4b9ecffff1c8baa1245a3b634a03efac06
title: Set SuppressUsersSync to control user synchronization between Salesforce and OM Plus
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_set_suppressuserssync_to_control_user_synchronization_between_salesforce_andom_plus_242409.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_set_suppressuserssync_to_control_user_synchronization_between_salesforce_andom_plus_242409.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eaca9a517f1dca796be5c22c74dbab318ce3a7f8a55f7d3a4986489f28c28a9e
description: Use the SuppressUsersSync custom setting to avoid product catalog synchronization for new and modified users who do not have access to Order Management Plus.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set SuppressUsersSync to control user synchronization between Salesforce and OM Plus

Use the SuppressUsersSync custom setting to avoid product catalog synchronization for new and modified users who do not have access to Order Management Plus.

SuppressUsersSync enables or disables user synchronization globally between Salesforce and Order Management Plus. You can set the SuppressUsersSync setting to true or false. This setting is false by default, and is part of the post-installation process.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

User synchronization is also affected by the **OMplus Enabled** setting. For more information, see [Enable user access to Order Management Plus](https://help.salesforce.com/s/articleView?id=ind.comms_t_enable_user_access_to_order_management_plus_242467.htm&release=264.0.0&type=5 "The OMplus Enabled setting specifies if the user is synchronized to Order Management Plus. If you select OMplus Enabled, you give the user access to Order Management Plus.").

To set **SuppressUsersSync**, follow these steps:

1. Click Setup.
2. In the **QuickFind/Search** field, type Custom Settings.
3. From the search results, click Custom Settings. The Custom Settings page appears.
4. Find XOMSetup and click its associated Manage link. The XOMSetup page appears.
5. Click New. The Edit page appears.
6. Enter the following:
    
    - **Name**: SuppressUsersSync
    - **Key**: SuppressUsersSync
    - **Value**: True.
7. Click Save.

The SuppressUsersSync setting is set to the value you entered.

If you want to test the setting and user synchronization between OM Standard and OM Plus, see [Test that user info exported from OM Standard to OM Plus](https://help.salesforce.com/s/articleView?id=ind.comms_t_test_that_user_info_exported_from_om_standard_to_om_plus_242516.htm&release=264.0.0&type=5 "After catalog synchronization is complete, you can check to see that a user has been exported to Order Management Plus.").