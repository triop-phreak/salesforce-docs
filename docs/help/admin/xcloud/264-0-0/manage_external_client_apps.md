---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b4b33799e658d46c7f9df4e0d07bed0a67c6438e4b680ae82a6dcd17fd3617e
title: Manage External Client Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/manage_external_client_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.manage_external_client_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e0a629304003b1a3d36381dab7c32e7ba4a86e31a4679c58e3435c4bef917b4
description: After creating an external client app and configuring its distribution state, define its specific characteristics.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Manage External Client Apps

After creating an external client app and configuring its distribution state, define its specific characteristics.

Enable plugins, monitor usage, work with custom attributes, and more.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_tip.png)

Tip Setup with Agentforce can help you work with external client apps more efficiently. For more information, see [Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_overview.htm&language=en_US) and [Identity Management in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_identity.htm&language=en_US).

- **[Configure OAuth Policies](https://help.salesforce.com/s/articleView?id=xcloud.external_client_app_oauth_policies_configuration.htm&release=264.0.0&type=5)**  
    OAuth policies are an important part of the external client app OAuth plugin that are generated with default values when an external client app is saved or during deployment to a subscriber org. Admins configure the OAuth policies file for their specific use case.
- **[Manage External Client App OAuth Usage](https://help.salesforce.com/s/articleView?id=xcloud.manage_external_client_app_usage.htm&release=264.0.0&type=5)**  
    The External Client Apps OAuth Usage page displays information about external client apps for the current org, all users for a specific external client app, and all tokens for a specific user. These apps have an active access or refresh token. From this page, you can revoke a specific token, all tokens for a user of a specific external client app, or all tokens of a specific external client app.
- **[Manage the Start URL for External Client Apps](https://help.salesforce.com/s/articleView?id=xcloud.manage_eca_start_url.htm&release=264.0.0&type=5)**  
    A start URL defines the page where users end up when they run an external client app. The admin of an external client app sets an OAuth-specific start URL or a custom start URL from the Policies tab of the External Client App Manager.
- **[Configure Custom Scopes for External Client Apps](https://help.salesforce.com/s/articleView?id=xcloud.custom_scopes_for_external_client_apps.htm&release=264.0.0&type=5)**  
    Personalize your external client apps by using OAuth custom scopes. Like with connected apps, OAuth custom scopes define the permissions of an external client app to access protected resources hosted by an external entity. External client apps support packaging these custom scopes for distribution.
- **[Preauthorize User App Access Through External Client App Policies](https://help.salesforce.com/s/articleView?id=xcloud.preauth_user_app_access_through_eca.htm&release=264.0.0&type=5)**  
    Configure who can use your app by defining preauthorized users. When users who are preauthorized access the app, they can bypass the Allow or Deny permission window that pops up.
- **[Configure an External Client App to Show in the App Launcher](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_for_app_launcher.htm&release=264.0.0&type=5)**  
    To configure your external client app so that it shows up in App Launcher, mark it as visible in the App Menu page in Setup.
- **[Delete an External Client App](https://help.salesforce.com/s/articleView?id=xcloud.delete_an_external_client_app.htm&release=264.0.0&type=5)**  
    Delete the external client app from the org where it was created. Deleting an external client app breaks all integrations that use that app.