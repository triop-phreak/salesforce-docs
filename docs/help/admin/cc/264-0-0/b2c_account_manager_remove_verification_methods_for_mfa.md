---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f16062ea90d6b3a976d49ed1d661513823ea03692f8dc01240e4c0621f5447db
title: Remove Verification Methods for Multifactor Authentication in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_remove_verification_methods_for_mfa.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_remove_verification_methods_for_mfa.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57db1eb0dc78c32eb6e31ccc595c84b6ccf6bec10bf44c8a5ea1f1a4bf35f434
description: If you want to replace a multifactor authentication (MFA) verification method, you can remove registered methods from your Account Manager account.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Remove Verification Methods for Multifactor Authentication in B2C Commerce

If you want to replace a multifactor authentication (MFA) verification method, you can remove registered methods from your Account Manager account.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Before you remove a method, make sure you have another registered method. If you lose access to your account, contact your account administrator to restore access.

1. Log in to Account Manager.
    
    See [Log In to Account Manager in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_login.htm&release=264.0.0&type=5 "Log in to Account Manager with single sign-on (SSO) or with your username.").
2. Click **Account Information**.
3. Under **Multi-Factor Verification**, click the trash bin icon of the method you want to remove.
    
    Account Manager displays a message asking you to confirm that you want to remove the method.
4. Click **Remove**.

#### See Also

- [Types of Verification Methods for Multifactor Authentication in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_register_verification_methods_for_mfa.htm&release=264.0.0&type=5 "Multifactor authentication (MFA) is an extra layer of protection beyond a single password.")
- [Verification Methods for Account Manager Multifactor Authentication](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_verification_methods_for_mfa.htm&release=264.0.0&type=5 "Account Manager supports phishing-resistant and standard verification methods for multifactor authentication (MFA). Each method confirms your identity when you log in to B2C Commerce applications.")