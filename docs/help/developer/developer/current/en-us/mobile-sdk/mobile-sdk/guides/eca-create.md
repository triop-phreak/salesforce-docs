---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11b7d3f3b6a35f767314796128633dff000941abf39418dbdccce85000f2c5a7
title: Create an External Client App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/eca-create.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/eca-create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e49c4ce37dfb9bff5cb2df61315625c6c675309d98fb79597aafa5273ff11585
products:
  - Mobile App
---
# Create an External Client App

External client apps are the new generation of connected apps, designed to improve security and solve packaging and distribution issues that affect connected apps.

**note:** Connected apps creation is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. However, we recommend using external client apps instead. If you must continue creating connected apps, contact Salesforce Support. See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1) for more details. If you have an existing local connected app, migrate your app by following the directions in [Create an External Client App from a Connected App](https://help.salesforce.com/s/articleView?id=xcloud.migrate_connected_app_to_external_client_app.htm&type=5).

A Salesforce administrator creates external client apps on the Salesforce server. Salesforce external client apps include many settings that are used only by other mobile offerings such as the Salesforce app. The following steps cover the settings that apply to Mobile SDK apps.

To create an external client app:

1. From Setup, in the Quick Find box, enter **App Manager**, and then select **App Manager**.
2. Click **New External Client App**.
3. Under **Basic Information**, fill out the form as follows:
   - **External Client App Name**: (whatever you like; can contain spaces)
   - **API Name**: accept the suggested value
   - **Contact Email**: enter your email address
   - **Distribution State**: To develop an external client app for your local org, select **Local**. To develop an external client app for packaging and distribution, set the Distribution State to **Packaged**.
4. Under **API (Enable OAuth Settings)**, check **Enable OAuth Settings**.
5. Set **Callback URL** to any URL string, real or fictional, such as `mysampleapp://auth/success`. If autofill offers a suggestion, do not accept it. Instead, type in the callback URL.
6. Under **Available OAuth Scopes**, select:
   - Access the identity URL service (`id`, `profile`, `email`, `address`, `phone`)
   - Manage user data via APIs (`api`)
   - Manage user data via Web browsers (`web`)
   - Perform requests at any time (`refresh_token`, `offline_access`)
   - (Optional) Access the Salesforce API Platform (`sfap_api`)
   - (Optional) Access chatbot services (`chatbot_api`)
7. Click **Add**. This set of scopes works well for most Mobile SDK apps.
8. Under **Security**:
   - Uncheck **Require Secret for Web Server Flow**.
   - Uncheck **Require Secret for Refresh Token Flow**.
   - (Recommended) Check **Issue JSON Web Token (JWT)-based access tokens for named users**.
9. Click **Create**.

## Configure an External Client App’s Push Notification Settings

To configure an ECA’s push notification settings, see:

- [Configure the External Client App’s Push Notification Settings and Policies for iOS](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_push_notifications_ios.htm&type=5)
- [Configure the External Client App’s Push Notification Settings and Policies for Android](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_push_notifications_android.htm&type=5)

## See Also

- _Salesforce Help_: [Create an External Client App](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create.htm&type=5)
- _Salesforce Help_: [Comparison of Connected Apps and External Client Apps Features](https://help.salesforce.com/s/articleView?id=xcloud.connected_apps_and_external_client_apps_features.htm&type=5)
- _Salesforce Help_: [Create an External Client App from a Connected App](https://help.salesforce.com/s/articleView?id=xcloud.migrate_connected_app_to_external_client_app.htm&type=5)