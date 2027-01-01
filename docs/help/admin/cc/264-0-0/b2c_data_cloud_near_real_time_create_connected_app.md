---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 955eda828f6d87c6cfcc5a998a8cd6f1838c76840dcab116a5903f7e2265079f
title: Create a Connected App for Near Real-Time Segmentation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_near_real_time_create_connected_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_near_real_time_create_connected_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cfe79775e1163bbd4913a8f41b88c960797cc80d2877fba2ed38118ffc88e34
description: After you install the B2C Commerce data kit, create a segment, and create a data graph, you create a connected app.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Connected App for Near Real-Time Segmentation

After you install the B2C Commerce data kit, create a segment, and create a data graph, you create a connected app.

1. Log in to your Salesforce org.
2. From **Setup**, in the Quick Find box, enter External Client App Manager.
3. Click **New External Client App**.
4. Specify an app name and contact email address.
5. Select **Enable OAuth**.
    
    When you select this setting, additional OAuth settings appear.
6. Enter callback URL as https://login.salesforce.com/services/oauth2/success.
7. Add the following OAuth scopes to the **Selected OAuth Scopes** list:
    
    - Manage Data 360 profile data (cdp\_profile\_api)
    - Manage user data via APIs (api)
    - Perform ANSI SQL queries on Data 360 data (cdp\_query\_api)
    - Perform requests at any time (refresh\_token, offline\_access)
    - Perform segmentation on Data 360 data (cdp\_segment\_api)
8. Select **Enable Client Credentials Flow**.
9. Select **Require Secret for Web Server Flow**.
10. Select **Require Secret for Refresh Token Flow**.
11. Click **Save**.
12. Go to **External Client App Manager** and click your app.
13. Click **Edit Policies**.
14. Under OAuth Flows and External Client App Enhancements, select **Enable Client Credentials Flow**.
15. Under Client Credentials Flow, search for and select a user.
    
    You can select any user in the org who can use multi-factor authentication (MFA) by email or push notification.
16. Under Refresh Token policy, select **Expire refresh token if not used for specific time**.
    
    The default is 30 days.
17. For IP Relaxation, select **Relax IP restrictions**.
18. Click **Save**.

#### See Also

- [Configure a Connected App for the OAuth 2.0 Client Credentials Flow](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_client_credentials_setup.htm&type=5&language=en_US)
- [JDBC Driver: Connected App Setup](https://github.com/forcedotcom/Salesforce-CDP-jdbc/#connected-app-setup)
- [Near Real-Time Customer Segmentation with Data 360](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_near_real_time_container.htm&release=264.0.0&type=5 "B2C Commerce storefronts can now leverage customer segments created in Data 360 on a near real-time basis, eliminating the need for batch activation. With up-to-date customer segments, your storefronts can provide timely, personalized, and targeted shopper experiences.")