---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d4d6bd52df06383b445ba09662d33f81df16720c9780e887ffaa6f41ec10cff
title: Configure Salesforce Identity for Point of Sale SSO
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_config_sso_salesforce_identity.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_config_sso_salesforce_identity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c7fb214664c2801a301c3b68d570d5ac38c72335cd4f92320ceffb1e86e1e73
description: Connect Point of Sale to your identity provider (Azure AD or OneLogin) through Salesforce Identity.
products:
  - Commerce
release: "264"
---
# Configure Salesforce Identity for Point of Sale SSO

Connect Point of Sale to your identity provider (Azure AD or OneLogin) through Salesforce Identity.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important This feature is available for Hyperforce only. For the legacy platform, configure POS app SSO through OneLogin instead. See [Establish OneLogin with POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_one_login.htm&release=264.0.0&type=5 "Integrate your Point of Sale (POS) app with OneLogin to validate store associate credentials. Verify secure communication with Salsesforce and streamline user management using your existing identity and access management tools. Configure your OneLogin portal and CMS settings to enable seamless authentication for both online and offline access.").

Prerequisites

- User accounts configured in Salesforce or linked to third-party identity provider. See Integrate B2C Commerce with Single Sign-On.
- Store Associate Feed containing store associate IDs, names, store IDs, and roles.

1. In CMS, go to **Integrations** | **Single Sign On Configuration**.
2. Toggle **Enable** to turn on SSO.
3. For **Provider Name**, select Salesforce Identity.
4. Enter your OAuth credentials:
    1. **Consumer Key**: Enter the consumer key from your external client app.
    2. **Consumer Secret**: Enter the consumer secret from your external client app.
5. For **Redirect URL**, enter the callback URL (for example, `sfpos://oauth/callback`).
6. For **Default Scopes**, enter the required OAuth scopes (for example, `api, web, openid, refresh_token`).
7. Configure the endpoint URLs:
    1. **Token Endpoint URL**: Enter your Salesforce org token endpoint.
    2. **Authorize Endpoint URL**: Enter your Salesforce org authorization endpoint.
    3. **User Info Endpoint URL**: Enter your Salesforce org user info endpoint.
8. Save the configuration.

![Single Sign-On Configuration settings in the CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_config_sso_salesforce_identity.png)

#### See Also

- [_Salesforce Help:_ Secure Point of Sale CMS Access (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_secure_cms_access.htm&language=en_US)

## Create Store Associates for Salesforce Identity SSO

Create a store associate in CMS for each user who signs in to the POS app with Salesforce Identity.

Each user who signs in with Salesforce Identity needs a store associate record in CMS. The Store Associate ID must match the username of the user in your Salesforce org.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important After you create a store associate, you can't change the Store Associate ID. To fix an incorrect ID, create a new store associate and deactivate the incorrect one.

1. In CMS, go to **Store Management > Associates > Associates**.
2. Select **Add** in the top right corner.
3. Enter the required fields:
    1. **Store Associate ID**: Enter the username of the user from Users in your Salesforce org.
    2. **Associate Password**: Create a password for the store associate. The password is required for offline login.
    3. **Store ID**: Select the main store where the store associate works.
    4. **Associate Role**: Select the role of the store associate.
4. Enter the optional fields as needed. These fields don't need to match the Salesforce user. For example, **Associate Pin** resets the password, and **Email Address** is required only if the associate needs to view store analytics in CMS.
5. Select **Save**.