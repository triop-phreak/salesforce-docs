---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c305e24ffdac84f5fff45d7c7fd18e1269897a6c6010d2c912cecdd43839d24d
title: Change Your Account Manager Password in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_reset_password.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_reset_password.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61aa26d3cd0bc38c11326c79a5297dfc5ed991eaf314cb8d5e4f96270b47a76d
description: You must change your Account Manager password every 90 days. If your password expires, you can still define a new one.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Change Your Account Manager Password in B2C Commerce

You must change your Account Manager password every 90 days. If your password expires, you can still define a new one.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note To improve security, if a user is logged in and resets their password, their session is automatically invalidated. To continue their session, the user must log in again.

After a password has expired, you can attempt to log in six times to set a new password before your account is temporarily locked. After you successfully log in with an expired password, immediately reset your password.

This procedure works only when your Account Manager account isn't linked to a Salesforce Identity account.

1. Log in to Account Manager.
    
    See [Log In to Account Manager in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_login.htm&release=264.0.0&type=5 "Log in to Account Manager with single sign-on (SSO) or with your username.").
2. Click **Password**.
3. In the **Current Password** field, reenter your current password.
4. In the **New Password** field, enter your new password.
    
    Passwords accept only standard ASCII characters.
    
    As you enter characters, the page gives you feedback about the security strength of your password.
5. In the **Confirm Password** field, reenter your new password.
6. Click **Change Password**.

#### See Also

- [Reset a Forgotten Password in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_reset_forgotten_password.htm&release=264.0.0&type=5 "You can reset your password if you forgot it. However, this procedure works only if you successfully activated your account.")