---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 680c247e210df85e325b7aba3c1646d32eb2492d2a94a40b71728a6006e26b52
title: Set Up an Associate PunchOut for Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_settings_punchout_associate.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_punchout_associate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6eb2259b0d49a6ccdb03b223c5255636354504f687fdee702f56e7e25c09c6d
description: Log in store associates to a PunchOut site automatically with their single sign-on (SSO) credentials. When an associate opens the PunchOut from the POS app, the associate doesn’t log in again.
products:
  - Commerce
release: "264"
---
# Set Up an Associate PunchOut for Point of Sale

Log in store associates to a PunchOut site automatically with their single sign-on (SSO) credentials. When an associate opens the PunchOut from the POS app, the associate doesn’t log in again.

- Use Modern POS app build 12.7 or later.
- Turn on single sign-on for your store associates, and make sure that associates sign in to the POS app with SSO. See [Point of Sale Single Sign-On](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_single_signon.htm&release=264.0.0&type=5 "Point of Sale Single Sign-On (SSO) lets users sign in with a single set of credentials and access components such as the Content Management System (CMS) and the POS app. Point of Sale supports common identity providers (IdPs), including OneLogin and Azure Active Directory (Azure AD)."). Without SSO, the PunchOut page loads without signing in the associate, and the associate logs in manually.

1. In CMS, go to **Store Management | Store Settings | Advanced | Punchout Configurations**.
2. Create a PunchOut record, or edit an existing record.
3. Enter the PunchOut URL.
4. For **Authenticate punchout as**, select how the PunchOut authenticates the associate.
    - **Associate – Salesforce Site**: Select this option when a Salesforce Lightning web component hosts the PunchOut URL. The POS app gets a session token for the associate and passes it to the PunchOut site, and the PunchOut site handles the session. This option doesn’t support Salesforce Experience Cloud sites.
    - **Associate – External Site**: Select this option when a site outside Salesforce hosts the PunchOut URL. The POS app sends the associate’s SSO access token to the external URL as a request header. You or your implementation partner must validate that the flow works end to end with the PunchOut site.
    - **None**: The default option. All PunchOuts that existed before this feature use this option.
5. Save your changes.

Create a deep link for the PunchOut record. See [Supporting PunchOut Webpages on POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_punchout_webpages.htm&release=264.0.0&type=5 "Integrate web-based workflows, like adding custom products, directly into store transactions using the Point of Sale (POS) app. Launch preconfigured web pages from the POS app to securely pass data and trigger actions via URL parameters. The POS app receives a message upon completion, which streamlines tasks such as customer login and cart navigation, enhancing the in-store shopping experience."). For example, add the deep link to the POS app menu. When an associate opens the deep link, the PunchOut page opens with the associate already signed in.

#### See Also

- [Supporting PunchOut Webpages on POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_punchout_webpages.htm&release=264.0.0&type=5 "Integrate web-based workflows, like adding custom products, directly into store transactions using the Point of Sale (POS) app. Launch preconfigured web pages from the POS app to securely pass data and trigger actions via URL parameters. The POS app receives a message upon completion, which streamlines tasks such as customer login and cart navigation, enhancing the in-store shopping experience.")