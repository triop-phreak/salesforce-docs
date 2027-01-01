---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8397b9f4aed723ca96657e43c0e12c3e5687725b51daafdc5b03ac69404c9c3b
title: Reset a Forgotten Password in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_reset_forgotten_password.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_reset_forgotten_password.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5160352fd798fe7e3d114c5b30c1a88a90509d6479a15aadf2166da47cc56553
description: You can reset your password if you forgot it. However, this procedure works only if you successfully activated your account.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Reset a Forgotten Password in B2C Commerce

You can reset your password if you forgot it. However, this procedure works only if you successfully activated your account.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

This procedure works only when your Account Manager account isn't linked to a Salesforce Identity account.

If your account is locked after six unsuccessful login attempts, you can't use **Forgot Password**. Wait 30 minutes, or ask your account administrator to unlock your account.

1. In a web browser, go to https://account.demandware.com/.
2. Enter your username (email address).
3. Click **LOG IN**.
4. Click the **Forgot Password?** link.
    
    The Forgot Your Password? page opens.
5. In the **Email Address** field, enter your email address.
6. Click **Submit**.
    
    A message is sent to your email address. The message contains an activation code you can use to reset your password. The Forgot Your Password? page also shows a **Code** field, in which you can enter the activation code.
7. Access your email account, open the email message, and copy the activation code.
8. In the **Code** field, paste the activation code you copied from the email.
9. Click **Submit Code**.
10. In the **New Password** field, enter your new password.
    
    Passwords accept only standard ASCII characters.
    
    As you enter characters, the page gives you feedback about the security strength of your password.
11. In the **Confirm Password** field, reenter your new password.
12. Click **Change Password**.
    
    A second message is sent to your email address, indicating that your password has changed. The purpose of this message is either to confirm that your activation was successful or to warn you that someone else tried to change the password. If someone else tried to change the password, contact your account administrator or help desk.

#### See Also

- [Change Your Account Manager Password in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_reset_password.htm&release=264.0.0&type=5 "You must change your Account Manager password every 90 days. If your password expires, you can still define a new one.")