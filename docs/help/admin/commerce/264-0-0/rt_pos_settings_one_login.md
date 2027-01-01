---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e6aea4da26ccdd04172c514f5cba4d1985da77804c0d5f3ef3a26756eabc0a8
title: Establish OneLogin with POS App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_settings_one_login.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_one_login.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 565e09b25567d73eadda41a779aa46833ccb72b2d09a0687b81a285a63b554ce
description: Integrate your Point of Sale (POS) app with OneLogin to validate store associate credentials. Verify secure communication with Salsesforce and streamline user management using your existing identity and access management tools. Configure your OneLogin portal and CMS settings to enable seamless authentication for both online and offline access.
products:
  - Commerce
release: "264"
---
# Establish OneLogin with POS App

Integrate your Point of Sale (POS) app with OneLogin to validate store associate credentials. Verify secure communication with Salsesforce and streamline user management using your existing identity and access management tools. Configure your OneLogin portal and CMS settings to enable seamless authentication for both online and offline access.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important This article applies to the legacy platform. If you're on Hyperforce, configure POS app SSO through Salesforce Identity instead. See [Configure Salesforce Identity for Point of Sale SSO](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_config_sso_salesforce_identity.htm&release=264.0.0&type=5 "Connect Point of Sale to your identity provider (Azure AD or OneLogin) through Salesforce Identity.").

Prerequisites:

- Modern POS App Build: 7.11.5 or greater
- Files: [Store Associate Feed](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_store_ass.htm&release=264.0.0&type=5 "The store associate feed drives the functionality that creates store associates for all stores. If an associate exists in Point of Sale, all of the data is updated with content from the file.") containing store associate IDs, names, store IDs, and roles. This will be necessary to provide the mapping between the 3rd party providers and Point of Sale's backend subsystems.

[OneLogin](https://www.onelogin.com/) is used to validate the credentials of a store associate. After the login information is validated, communication with Point of Sale cloud is established. For information about integrating OneLogin for CMS, see [Enabling OneLogin with CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_enable_onelogin.htm&release=264.0.0&type=5 "Integrate OneLogin with Point of Sale CMS to validate user credentials during login. After the login information is validated, establish communication with Point of Sale.").

## OneLogin Portal Configuration

Create a OneLogin application.

1. Go to your OneLogin's portal account.
2. Go to **Applications > Applications: Add App > OpenId Connect (OIDC)**.
3. Under **Configuration**, set the redirect URL (for example com.yourcompany.pos.oidc://callback).
4. Under **SSO**, set **Application Type** to "Native" and Authentication Method to "**None (PKCE)**".

## Configure Point of Sale CMS and OneLogin Integration

Configure Point of Sale CMS to integrate with your OneLogin account.

1. Go to **Advanced > Single Sign-On Configurations**.
2. Select **Create** on the top right of the screen or select an existing configuration.
3. Turn on **Enable**. To disable integration with OneLogin, turn it off. This advises the app to treat it as inactive.
4. Fill out the required areas by referring to the following:
    1. **Provider Name**: Select "**One Login**".
    2. **Consumer Key**: Enter the consumer key of your OneLogin account, which can be found by going to **{Application} > SSO > Client ID**.
    3. **Redirect URL**: Enter the URL in your OneLogin account, which can be found by going to **{Application} > Configuration > Redirect URI's**.
    4. **Default Scopes**: Provide a scope that will determine the information you recieve about a user during the authorization process. For example, "**openid email profile**".
    5. **Token Endpoint URL**: Enter the token issuer URL. For example, "https://tokenEndpointURL.com".
5. Save your changes. ![The Edit Single Sign-on configuration in Point of Sale CMS, where you enter your ONeLogin credentials.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_onelogin_gne_settings.png)

## Authentication

Whether logging into POS in online or offline mode, each user has a single store associate ID. Store associate details can be found in the CMS by going to **Store Management > Associates > Search Associates > Pencil.**

Depending on which mode the user is in determines the password the user provides to authenticate into the Modern POS.

 
| Modern POS Online/Offline State | Authentication |
| --- | --- |
| User is "online" | OneLogin |
| User is "offline" | Password stored in CMS |
| User is transitioning from "offline" to "online" | OneLogin |

## Sesion Timeout

Idle session timeout can be enabled in which the user will be required to log in after a period of inactivity. This can be configured in Point of Sale CMS:

1. Go to **Apps > All >**.
2. Edit an app config.
3. Go to **Modules > Settings**.
4. Turn on **Enable Session Timeout**.
5. Under **Session Timeout in Seconds**, specify how long the app can be idle before the user reenters their credentials.
6. Save your changes. ![The Single Sign-on Session Timeout settings in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_sso_timeout.png)

As the session is approaching expiration, the user is prompted with the following message notifying them their session is about to expire.![An SSO session expiry warning window in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_sso_expiry_warning.png)

After the session expires, the user sees this screenshot. If they cannot provide valid credentials, they are logged out and shown the login screen.![The Please Login to COntinue window in the POS app that users see when their SSO session expires.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_sso_expired_reauth.png)

## Manager Approval

When a sales associate logs into POS, specific features require manager approval. Such features include:

- [Till Management](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_till_mgmt.htm&release=264.0.0&type=5 "Use the Point of Sale (POS) app to manage tills in-store and reconcile all tills at the same time.")
- [Price Correction](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_discounts_corrections.htm&release=264.0.0&type=5 "Efficiently manage pricing adjustments and errors at checkout using manual discounts and price corrections in the POS app. Discounts can be applied, for instance, to damaged items. You can also set checks and manager approval rules to limit the changes that associates can make. Configure these settings in CMS before using them in the POS app.")
- [No Receipt Returns](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_nrr_overview.htm&release=264.0.0&type=5 "Allow returns for customers who don’t have a purchase receipt or a customer profile. No Profile, No Card, No Receipt Returns (NRR) in Point of Sale are performed at the lowest historical price and only if the returning item is still available in the system.")
- [Cycle Count](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_creating_or_starting_cycle_counts.htm&release=264.0.0&type=5 "Create cycle counts to accurately manage inventory records. You can create them in the Point of Sale (POS) CMS, the POS app, or with an API.")

When a sales associate attempts to perform one of these actions they are prompted for manager approval.

![The Manager Login window in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_sso_manager_login.png)

Upon tapping "**APPROVE**", a manager is prompted to enter their credentials.

![The onelogin screen in the POS app where managers enter their credentials before approving an associate's actions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_sso_manager_approve.png)

The manager enters their username and password. After the manager approves the action, the associate can continue.

## Troubelshooting

When using iOS 14 and earlier, you can wrongfully dismiss the login modal via swiping or tapping outside the window. If this happens, restart the POS app.