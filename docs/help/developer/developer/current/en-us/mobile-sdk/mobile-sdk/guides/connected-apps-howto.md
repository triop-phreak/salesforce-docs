---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 444ead70c6a3b137b7d10f1a45b9601de8ff5c01646d21355d5bba74b6e719eb
title: Create a Connected App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/connected-apps-howto.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/connected-apps-howto.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cea9619acd0f53b2f686537a1fe98d21a0ed256e83b029e301b712183499d3eb
products:
  - Mobile App
---
# Create a Connected App

A Salesforce administrator creates external client apps or connected apps on the Salesforce server. Salesforce external client apps and connected apps include many settings that are used only by other mobile offerings such as the Salesforce app. The following steps cover the settings that apply to Mobile SDK apps.

**note:** Connected apps creation is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. However, we recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm) instead. If you must continue creating connected apps, contact Salesforce Support. See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1) for more details. To create an external client app, see [Create an External Client App](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/eca-create.md).

To create a connected app:

1.  Log in to your Salesforce instance.
2.  From Setup, enter `Apps` in the Quick Find box, and then select **Apps**.
3.  Go to **External Client Apps**, and then select **Settings**.
4.  Select **New Connected App**.
5.  Perform steps for [Basic Information](#basic-information).
6.  Perform steps for [API (Enable OAuth Settings)](#api-enable-oauth-settings).
7.  If applicable, perform the optional steps for [Mobile App Settings](#mobile-app-settings).
8.  Click **Save**.

If you plan to support push notifications, see [Push Notifications and Mobile SDK](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/push-intro.md) for additional connected app settings. You can add these settings later if you don’t currently have the necessary information.

After you create your connected app, be sure to copy the consumer key and callback URL for safekeeping. You use these values in Mobile SDK apps for OAuth configuration. To look them up later in Lightning Experience:

1.  In Lightning Experience, go to Setup.
2.  Navigate to **Apps** | **App Manager**.
3.  Select an unmanaged connected app (where App Type equals **Connected**).
4.  Click the dropdown button at the right end of the row and select **View**.

**note:** - For basic Mobile SDK apps, the callback URL doesn’t have to be a valid URL; it only has to match what the app expects in this field. You can use any custom prefix, such as `sfdc://`.
- To support advanced authentication, the callback URL must be a valid endpoint using your custom URI scheme.
- For IdP use cases, the callback URL must be a valid endpoint using the HTTPS protocol.
- The detail page for your connected app displays a consumer key. It’s a good idea to copy this key, as you’ll need it later.
- After you create a new connected app, wait a few minutes for the token to propagate before running your app.

## Basic Information

Specify basic information about your Mobile SDK app in this section.

1.  Enter a connected app name and press Return. The name you enter must be unique among connected apps in your org and may contain spaces.

    **note:** Salesforce automatically fills in the API Name field with a version of the name without spaces.

2.  Enter a contact email.

Other basic information fields are optional and are not used by Mobile SDK.

## API (Enable OAuth Settings)

1.  Select **Enable OAuth Settings**.
2.  Enter the callback URL (endpoint). Mobile SDK uses this URL to call back to your application during authentication. This value must match the OAuth redirect URI specified in your app’s project configuration.
3.  For Selected OAuth Scopes, select **Access and manage your data (api)**, **Perform requests on your behalf at any time (refresh_token, offline_access)**, and **Provide access to your data via the Web (web)**.
4.  To support Mobile SDK apps that perform authentication through the device’s native browser, deselect **Require Secret for Web Server Flow**.

## Mobile App Settings

Most settings in this section are not used by Mobile SDK. Here are the exceptions.

1.  To support PIN protection, select **PIN Protect**.
2.  To support push notifications, select **Push Messaging Enabled**. You can find instructions for this section at [Step 2: Creating a Connected App](https://developer.salesforce.com/docs/atlas.en-us.pushImplGuide.meta/pushImplGuide/pns_create_connected_app_overview.htm) in the _Salesforce Mobile Push Notifications Implementation Guide_.

## See Also

- [Create a Connected App](https://help.salesforce.com/articleView?id=connected_app_create.htm) in _Salesforce Help_.
- [Scope Parameter Values](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-scope-parameter-values.md)
