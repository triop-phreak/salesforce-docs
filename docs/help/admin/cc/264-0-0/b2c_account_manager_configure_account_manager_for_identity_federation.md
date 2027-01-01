---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2ba12d3b5d83e1c7b28e8fbd991ac1739da3ba82ca26c78416eed4c16718667
title: Configure Account Manager for Identity Federation in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_configure_account_manager_for_identity_federation.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_configure_account_manager_for_identity_federation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e37b5f417621e39dd2b6158d5d4b84d91ea8ee25cfad2adbdf638a6b102cac05
description: With identity federation, users access multiple applications or systems with a single set of credentials. When you combine identity federation with a Salesforce My Domain, users can link their Salesforce Identity credentials, or third-party Identity and Access Management (IAM) credentials through Salesforce Identity, with Account Manager.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Account Manager for Identity Federation in B2C Commerce

With identity federation, users access multiple applications or systems with a single set of credentials. When you combine identity federation with a Salesforce My Domain, users can link their Salesforce Identity credentials, or third-party Identity and Access Management (IAM) credentials through Salesforce Identity, with Account Manager.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. Find the My Domain name of your Salesforce org. You enter this value in Account Manager.
    1. Log in to your Salesforce org. From Setup, in the **Quick Find** box, enter My Domain, and then select **My Domain**.
    2. Under **My Domain Details**, note the value set for **My Domain Name**.
        
        ![My Domain Details in Salesforce Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_account_manager_identity_fed_4.png)
2. Log in to Account Manager.
    
    See [Log In to Account Manager in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_login.htm&release=264.0.0&type=5 "Log in to Account Manager with single sign-on (SSO) or with your username.").
3. Click **Organization** and select the organization that you want to add identity federation to.
4. Under Identity Federation with Salesforce Identity, select the option that fits your organization. For a definition of each option, see [Identity Federation with Salesforce Identity in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_identity_federation.htm&release=264.0.0&type=5 "With identity federation, users access multiple applications or systems with a single set of credentials. Account Manager uses identity federation to enhance security and the app login experience.").
5. (Optional) Select **Just-in-time user provisioning enabled**.
    
    This option automatically provisions new users in Account Manager. For requirements, see [User Provisioning Options for Account Manager Identity Federation](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_just_in_time_user_provisioning.htm&release=264.0.0&type=5 "With identity federation, Account Manager can create and link B2C Commerce user accounts for you with just-in-time user provisioning. Or you can create the accounts yourself and let Account Manager link them to Salesforce Identity the first time each user logs in with single sign-on (SSO).").
6. Specify the `My Domain` subdomain of your organization.
    1. From the dropdown, select the suffix.
        
        The default domain suffix is `my.salesforce.com`. If identity federation is allowed or enforced, you can change the value. For example, if you use a Salesforce Core sandbox, you can use `sandbox.my.salesforce.com` as the domain suffix.
        
        Supported Salesforce Core domain suffixes include:
        
        - `my.salesforce.com`
        - `sandbox.my.salesforce.com`
        - `develop.my.salesforce.com`
        - `trailblaze.my.salesforce.com`
        - `scratch.my.salesforce.com`
        - `sfdctest.my.salesforce.com`
        
        To change the subdomain name after setup, reset the Salesforce Identity integration. For these steps and answers to other common questions, see [Identity Federation FAQ and Troubleshooting for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_idfed_faq_troubleshooting.htm&release=264.0.0&type=5 "Find answers to common Identity Federation questions for B2C Commerce Account Manager, covering account linking and unlinking, Connected App setup, multi-org assignment, recovering when your identity provider is down, and using access keys for WebDAV and other clients that don't support SSO.").
7. If you selected the Just-in-time option, authenticate with your Salesforce org. Click **Start verification**.
    
    If you don't see the **Start verification** link, save your configuration and refresh the page.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note If you disable identity federation and later enable it, verify My Domain again.
    
    ![Identity Federation settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_account_manager_identity_fed_2.png)
    
    ![Identity Federation settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_account_manager_identity_fed_1.png)

Next, install Account Manager in your Salesforce org. See [Install Account Manager in Your Salesforce Org in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_install_account_manager_in_your_salesforce_org.htm&release=264.0.0&type=5 "Configure the Salesforce org where you want to use identity federation.").

#### See Also

- [User Provisioning Options for Account Manager Identity Federation](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_just_in_time_user_provisioning.htm&release=264.0.0&type=5 "With identity federation, Account Manager can create and link B2C Commerce user accounts for you with just-in-time user provisioning. Or you can create the accounts yourself and let Account Manager link them to Salesforce Identity the first time each user logs in with single sign-on (SSO).")
- [Identity Federation FAQ and Troubleshooting for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_idfed_faq_troubleshooting.htm&release=264.0.0&type=5 "Find answers to common Identity Federation questions for B2C Commerce Account Manager, covering account linking and unlinking, Connected App setup, multi-org assignment, recovering when your identity provider is down, and using access keys for WebDAV and other clients that don't support SSO.")