---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af49974045389da6e159e2d085eab795f8e97a28d53ebe0571c7a81c948e7d69
title: Marketing Cloud Connect User Types and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_user_types_and_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_user_types_and_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 649e626a7489b084c521feec2fdae7ee3d3457109a906e48681997961ff4ff42
description: To use most Marketing Cloud Connect functionality, users need a license for Marketing Cloud Engagement and a license for Sales or Service Cloud. Understand the user types and permissions associated with Marketing Cloud Connect.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Marketing Cloud Connect User Types and Permissions

To use most Marketing Cloud Connect functionality, users need a license for Marketing Cloud Engagement and a license for Sales or Service Cloud. Understand the user types and permissions associated with Marketing Cloud Connect.

- Marketing Cloud administrator
    
    The Engagement admin sets up and configures the Engagement account and users. This admin works with the Salesforce CRM administrator to install and set up Marketing Cloud Connect.
- Salesforce CRM (Sales or Service Cloud) administrator
    
    The Sales or Service Cloud admin sets up and configures a Salesforce CRM account and users. This admin works with an Engagement administrator to install and set up Marketing Cloud Connect.
- Marketing Cloud Connect API user
    
    The Marketing Cloud Connect API user completes the account-level connection between the Sales or Service Cloud and Marketing Cloud. If possible, use a dedicated system user as the Marketing Cloud Connect API user. If the Sales or Service Cloud org is connected to a Marketing Cloud Enterprise 2.0 account, the Marketing Cloud Connect API user’s business unit access in the Marketing Cloud determines which business units are available for use within the Sales or Service Cloud.
- Salesforce system user
    
    This Sales or Service Cloud user, previously called the tracking user, is required to complete the account-level connection between Engagement and Sales or Service Cloud. This user makes Marketing Cloud tracking data available in CRM. This user type is exclusively for sending to CRM audiences from Engagement in non-scope-by-user accounts. If possible, use a dedicated system user as the Salesforce system user, which does consume a user license.
- Marketing Cloud Connect administrator
    
    This person manages the setup of Marketing Cloud Connect within the Sales or Service Cloud.
- Marketing Cloud Connect user
    
    This person accesses Marketing Cloud Connect functionality in the Sales or Service Cloud, Engagement, or both. Access to Marketing Cloud Connect functionality in the Sales or Service Cloud is managed through CRM permissions and page layouts. Access to Marketing Cloud Connect functionality in Engagement is managed through Marketing Cloud Connect permissions. A license for both Engagement and Sales or Service Cloud is required at a minimum.

- Marketing Cloud for AppExchange Admin Permission
    
    This Salesforce CRM admin permission lets admins view all data and send to any contact, lead, campaign, or report.
- Marketing Cloud for AppExchange User Permission
    
    This non-admin permission lets Salesforce CRM users access the Marketing Cloud Connect interface, enabling them to perform sends. If the account is configured as “scope by user,” users view and send to only the records they own.
- Connected App Authentication Permission
    
    The Salesforce CRM admin creates this permission set during Marketing Cloud Connect installation and setup. Assign this permission to all Marketing Cloud Connect users. The connected app manages all cross-cloud authentication from Engagement into Sales or Service Cloud.

![Review Prerequisites and Install Package - Step 2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/mc_cross-cloud_products/images/connect---1-2-prereqs.png)

#### See Also

- [Marketing Cloud Connect Features](https://help.salesforce.com/s/articleView?id=mktg.mc_co_features.htm&release=264.0.0&type=5 "Learn about edition compatibility with Marketing Cloud Connect for Marketing Cloud Engagement and what features are available.")
- [Account Configuration for User Data Access](https://help.salesforce.com/s/articleView?id=mktg.mc_co_account_configuration_for_user_data_access.htm&release=264.0.0&type=5 "Marketing Cloud Engagement administrator and Sales or Service Cloud administrator review these options for configuring Marketing Cloud Connect data. Choose to set the account as scope by user or non-scope by user.")
- [Manage Users](https://help.salesforce.com/s/articleView?id=mktg.mc_co_manage_users.htm&release=264.0.0&type=5 "After completing the Marketing Cloud Connect for Marketing Cloud Engagement installation and setup, integrate Engagement and Sales or Service Cloud users to enable access to Marketing Cloud Connect.")
- [Permission-Based Access](https://help.salesforce.com/s/articleView?id=mktg.mc_co_permission_based_accessibility.htm&release=264.0.0&type=5 "If you purchased Marketing Cloud Engagement Licensing after our September 2016 Release, you can access Marketing Cloud Connect functionality. You can access the features when your Marketing Cloud and CRM users are connected: enter a valid username in the Salesforce.com status field on the Marketing Cloud user record.")