---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4be90efc4a20d631f649b4a3c75cdd7cdda0ed752968e3525c9077e7014d8fb1
title: Install Account Manager in Your Salesforce Org in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_install_account_manager_in_your_salesforce_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_install_account_manager_in_your_salesforce_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f71853fc8601c47bda44de99b6a773bd6616a1b638c1faaf64c837848ce29309
description: Configure the Salesforce org where you want to use identity federation.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Install Account Manager in Your Salesforce Org in B2C Commerce

Configure the Salesforce org where you want to use identity federation.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. Log in to your Salesforce org and select **Setup** | **Apps** | **Connected Apps** | **Connected Apps OAuth Usage**.
2. In the list of connected apps, locate B2C Commerce Account Manager and click **Install**.
    
    If Account Manager isn't listed as a connected app, it isn't configured. See [Configure Account Manager for Identity Federation in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_configure_account_manager_for_identity_federation.htm&release=264.0.0&type=5 "With identity federation, users access multiple applications or systems with a single set of credentials. When you combine identity federation with a Salesforce My Domain, users can link their Salesforce Identity credentials, or third-party Identity and Access Management (IAM) credentials through Salesforce Identity, with Account Manager.").
    
    ![List of Connected Apps](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_account_manager_identity_fed_3.png)
3. Click **Edit Policies**.
4. For **IP Relaxation**, select **Relax IP restrictions**, and save your changes.

Next, link your Account Manager account to Salesforce Identity. See [Link Your Account Manager Account to Salesforce Identity in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_link_account_to_salesforce_identity_sso.htm&release=264.0.0&type=5 "As an Account Manager user, link your own account to a Salesforce Identity account at login. Log in to Account Manager, choose to link with a Salesforce account, and confirm. Whether multifactor authentication is required depends on whether your organization sets Identity Federation to Allowed or Enforced.").

#### See Also

- [Identity Federation FAQ and Troubleshooting for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_idfed_faq_troubleshooting.htm&release=264.0.0&type=5 "Find answers to common Identity Federation questions for B2C Commerce Account Manager, covering account linking and unlinking, Connected App setup, multi-org assignment, recovering when your identity provider is down, and using access keys for WebDAV and other clients that don't support SSO.")