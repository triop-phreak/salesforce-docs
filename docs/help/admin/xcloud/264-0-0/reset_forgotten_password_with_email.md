---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24060befe29f1c86d32bb127e2f2b85de008eaf65b489f405ac3b479ba2e6be5
title: Reset Your Password With Your Email Address
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/reset_forgotten_password_with_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.reset_forgotten_password_with_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17805ef97f4ab45e679cce2bd749bbba058471a7f0969d321ed08717ec9d7773
description: If you forgot your password and your username, you can reset the password with the new Use Your Email Address button on the Reset Your Password page. You need your MFA method to verify your identity. In some cases, you're asked to answer your security question instead of using MFA.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Reset Your Password With Your Email Address

If you forgot your password and your username, you can reset the password with the new Use Your Email Address button on the Reset Your Password page. You need your MFA method to verify your identity. In some cases, you're asked to answer your security question instead of using MFA.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

If you're a Salesforce admin looking for help with resetting a user's password, see [Reset Passwords for Your Users](https://help.salesforce.com/s/articleView?id=xcloud.resetting_and_expiring_passwords.htm&language=en_US).

1. On the login page, click the forgot password link.
2. On the reset password page, click **Use Your Email Address**.
3. Enter your email address, and click **Continue**.
    
    Salesforce sends an email to the email address that's configured in your Salesforce personal settings. The email contains instructions to reset your password.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)
    
    Note If you don't see the email, check your spam folder. If you still can't find it, click Resend the email, and then repeat Step 2.
4. Click the link that's provided in the email. The link expires within 24 hours of when you requested password reset.
5. Salesforce prompts you to verify your identity. If you use multi-factor authentication (MFA), Salesforce prompts you to complete an MFA challenge. If you don't use MFA, Salesforce asks you to answer a security question.
6. After you verify your identity, enter your new password.

If you're having trouble resetting your password, contact your Salesforce admin. If that doesn't work, contact Salesforce Customer Support.