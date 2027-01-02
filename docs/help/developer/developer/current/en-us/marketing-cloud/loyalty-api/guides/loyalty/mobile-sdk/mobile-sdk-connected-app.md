---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5800f8706e622a6e2e17ce255a6632b546491173318570d30b6caa4c8402a85a
title: Create an External Client App to Integrate with Loyalty Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/mobile-sdk-connected-app.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-connected-app.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a2496cd838f88884c906ad243ce3f84a02b5a76945f3f0eaba97c25caf17781
products:
  - Loyalty Management
---

# Create an External Client App to Integrate with Loyalty Management

Create an external client app for Loyalty Management Mobile SDK to request access to Salesforce APIs and to enable secure integration with the APIs. To request access, integrate the app with the Salesforce API by using the OAuth 2.0 protocol.

| Required Editions                                               |
| --------------------------------------------------------------- |
| Available in: all editions that have Loyalty Management enabled |

| User Permissions Needed                            |                                                                         |
| -------------------------------------------------- | ----------------------------------------------------------------------- |
| To read, create, update, or delete connected apps: | Customize Application. AND. Modify All Data. OR. Manage Connected Apps. |

1.  Create an [External Client App](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5)

2.  Under API (Enable OAuth Settings), select **Enable OAuth Settings**

3.  In the Callback URL, enter a URL where Salesforce can send OAuth2 responses.

4.  Add these scopes to the Selected OAuth Scopes list.

    - Access the identity URL service (id, profile, email, address, phone)
    - Access Visualforce applications (visualforce)
    - Manage user data via APIs (api)
    - Perform requests at any time (refresh_token, offline_access)

5.  Select **Enable Authorization Code and Credential Flow** **Require Proof Key for Code Exchange (PKCE) Extension for Supported Authorization Flows** **Require Secret for Web Server Flow** **Require Secret for Refresh Token Flow**

6.  Save the app.

7.  From Setup, in the Quick Find box, enter `External Client Apps Manager` **External Client Apps Manager**

8.  From the actions list for the external client app, select **Edit Policies**

9.  Under OAuth Policies, from the Permitted Users dropdown, select **Admin approved users are Pre-authorized**

10. Select **Relax IP restrictions**

11. Select **Refresh token is valid until revoked**

12. Save your changes.

From the App Manager, for the external client app, click **Manage Consumer Details**, and copy the consumer key and consumer secret. Use these credentials in mobile applications to authenticate with Salesforce APIs.

**See Also**

- [_Mobile SDK Development Guide_: Create a Connected App](https://developer.salesforce.com/docs/atlas.en-us.noversion.mobile_sdk.meta/mobile_sdk/connected_apps_howto.htm)
