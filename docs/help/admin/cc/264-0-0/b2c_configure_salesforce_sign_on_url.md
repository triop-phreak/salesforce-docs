---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a5ba4eb830d9614c16364eb23dd091ad9fbe9c7ded62c036cd2ae3a3392ff84
title: Configure the Salesforce Sign-On URL in Business Manager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configure_salesforce_sign_on_url.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configure_salesforce_sign_on_url.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f0725d6010a8d89bbbd3ead2a64a56d7b1d5e7e5bcdb0de922000091a6e1365
description: After you create an Auth Provider in the Salesforce IdP sandbox org, Salesforce generates a single sign-on URL. Add this URL to the identity synchronization setting in Business Manager. These instructions apply whether Account Manager or the Salesforce org is the IdP for B2C Commerce Merchant Agent access.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure the Salesforce Sign-On URL in Business Manager

After you create an Auth Provider in the Salesforce IdP sandbox org, Salesforce generates a single sign-on URL. Add this URL to the identity synchronization setting in Business Manager. These instructions apply whether Account Manager or the Salesforce org is the IdP for B2C Commerce Merchant Agent access.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note If you configure a sign-in flow in the primary Salesforce org, continue to use your domain URL to sign in.

1. Locate the URL in your Salesforce Idp sandbox org.
    1. In your Salesforce org, at the top of the page, click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/setup_icon_no_border.png) and select **Setup**.
    2. In the Quick Find box, enter Auth Providers, and then select **Auth Providers**.
    3. Select the Auth Provider for Account Manager or Salesforce.
    4. In the Auth Provider’s Salesforce Configuration section, copy the **Single Sign-On Initialization URL**, paste it into a browser tab, and sign in.
        
        A successful sign-on confirms that the Auth Provider configuration is correct.
2. Add your Salesforce single sign-on URL in Business Manager.
    1. In Business Manager, select **Administration** | **Global Preferences** | **Agentforce** | **Identity Synchronization**.
    2. In **Salesforce Org Sign-In URL**, paste the single sign-on URL.
    3. Click **Save**.
    4. Click **Sign in to Salesforce**. The URL opens in a separate browser tab.
    5. After you’re signed in to the org, select **Test Agent Connection** to verify that the Merchant Agent call succeeds.

When using the Merchant Agent for the first time, all users in the Salesforce org see the **Sign in to Salesforce** button.

#### See Also

- [Configure SSO Using Account Manager as the IdP](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_idp.htm&release=264.0.0&type=5 "If you’re using Account Manager as an IdP, complete these tasks for the B2C Commerce Merchant Agent to work.")
- [Configure SSO to a Salesforce IdP Production Org](https://help.salesforce.com/s/articleView?id=cc.b2c_sso_idp_production_org.htm&release=264.0.0&type=5 "If your B2C Commerce instance connects to a Salesforce production org, configure a login flow so the Merchant Agent can work. No Auth Provider setup is required.")
- [Configure SSO to a Salesforce IdP Sandbox Org](https://help.salesforce.com/s/articleView?id=cc.b2c_sso_idp_sandbox_org.htm&release=264.0.0&type=5 "If your B2C Commerce instance connects to a Salesforce sandbox org, first configure an External Client App in the production Salesforce org. Then, configure an Auth Provider in the sandbox org. The Auth Provider uses the External Client App that you set up in the production org.")