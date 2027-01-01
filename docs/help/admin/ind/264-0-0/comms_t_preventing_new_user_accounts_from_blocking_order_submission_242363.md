---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 934fc7e57a9eddfa07fcfa4b2b91e424db192df630d869efde2ca21a21992b3e
title: Preventing New User Accounts from Blocking Order Submission
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_preventing_new_user_accounts_from_blocking_order_submission_242363.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_preventing_new_user_accounts_from_blocking_order_submission_242363.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc88ce39e3edcb9bae06055cd997641baa1b11efb426a7e1b727baf9774e19ae
description: You can avoid product catalog synchronization for new and modified users who do not have access to Order Management Plus.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Preventing New User Accounts from Blocking Order Submission

You can avoid product catalog synchronization for new and modified users who do not have access to Order Management Plus.

Anytime you create a new user account in Order Management, whether through Salesforce, LDAP synchronization, etc., there are two settings you can use to prevent order submission from being blocked in accordance with catalog synchronization between Order Management Plus and Salesforce.

The settings to control synchronization are:

- SuppressUsersSync: Enables and disables user synchronization globally between Order Management Plus and Salesforce. SuppressUsersSync is a custom setting in XOMSetup. You can set it to true or false. This setting is false by default, and is part of the post-installation process. For steps to set it up, see [Set SuppressUsersSync to control user synchronization between Salesforce and OM Plus](https://help.salesforce.com/s/articleView?id=ind.comms_t_set_suppressuserssync_to_control_user_synchronization_between_salesforce_andom_plus_242409.htm&release=264.0.0&type=5 "Use the SuppressUsersSync custom setting to avoid product catalog synchronization for new and modified users who do not have access to Order Management Plus.").
- OMplus Enabled: Specifies if the user is synchronized to Order Management Plus. A newly-created user should not have access to Order Management Plus. Therefore, OMplus Enabled is false by default. If you enable OMplus Enabled, you give the user has access to Order Management Plus. For steps to set it up, see [Enable user access to Order Management Plus](https://help.salesforce.com/s/articleView?id=ind.comms_t_enable_user_access_to_order_management_plus_242467.htm&release=264.0.0&type=5 "The OMplus Enabled setting specifies if the user is synchronized to Order Management Plus. If you select OMplus Enabled, you give the user access to Order Management Plus.")

The settings produce the following behavior:

- If SuppressUsersSync is **TRUE** and OMplusEnabled is **FALSE**, then the user is NOT synchronized to Order Management Plus.
- If SuppressUsersSync is **TRUE** and OMplusEnabled is **TRUE**, then the user is NOT synchronized to Order Management Plus.
- If SuppressUsersSync is **FALSE** or left undefined and OMplusEnabled is **FALSE**, then the user is NOT synchronized to Order Management Plus (i.e. User synchronized is disabled by default).
- If SuppressUsersSync is **FALSE** or left undefined and OMplusEnabled is **TRUE**, then the user IS synchronized to Order Management Plus.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

SuppressUsersSync has priority over OMplus Enabled.

- **[Set SuppressUsersSync to control user synchronization between Salesforce and OM Plus](https://help.salesforce.com/s/articleView?id=ind.comms_t_set_suppressuserssync_to_control_user_synchronization_between_salesforce_andom_plus_242409.htm&release=264.0.0&type=5)**  
    Use the SuppressUsersSync custom setting to avoid product catalog synchronization for new and modified users who do not have access to Order Management Plus.
- **[Enable user access to Order Management Plus](https://help.salesforce.com/s/articleView?id=ind.comms_t_enable_user_access_to_order_management_plus_242467.htm&release=264.0.0&type=5)**  
    The OMplus Enabled setting specifies if the user is synchronized to Order Management Plus. If you select OMplus Enabled, you give the user access to Order Management Plus.
- **[Test that user info exported from OM Standard to OM Plus](https://help.salesforce.com/s/articleView?id=ind.comms_t_test_that_user_info_exported_from_om_standard_to_om_plus_242516.htm&release=264.0.0&type=5)**  
    After catalog synchronization is complete, you can check to see that a user has been exported to Order Management Plus.