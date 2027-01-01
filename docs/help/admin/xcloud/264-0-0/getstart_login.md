---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79448e691f18d32fb86d230a8a9d8483d33d890bd6cf457cdf16e00ab30c637c
title: Troubleshoot Login Issues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/getstart_login.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.getstart_login.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aba622defb94860af86b107baf70229d03444fb6441ef9b5705d22f97fd68515
description: Can’t log in? Forgot your username or password, or you’re locked out from too many login attempts? To resolve login problems, try these solutions.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Troubleshoot Login Issues

Can’t log in? Forgot your username or password, or you’re locked out from too many login attempts? To resolve login problems, try these solutions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except <strong>Database.com</strong></td></tr></tbody></table>

If you’re having trouble logging in to your company’s org, these troubleshooting steps are for you. Some of the steps direct you to contact your [Salesforce admin](https://help.salesforce.com/s/articleView?id=xcloud.basics_understanding_administrator.htm&language=en_US). How you contact your admin depends on your company’s internal business policies and practices.

Your admin sets password policies for your org. These policies determine how many times you can attempt to log in, how long you’re locked out, and what your password requirements are.

To troubleshoot login issues, review these steps for common situations.

## Before you start, check the login URL.

Before you start troubleshooting a specific issue, confirm that you’re using the correct login URL. Your login URL depends on your company. In some cases, you go to login.salesforce.com to log in. In other cases, your login URL is similar to https://MyCompanyName.my.salesforce.com. If you're not sure, contact your Salesforce admin.

If you're a Salesforce admin or developer, there are more considerations for login URLs. Check out [Use the Correct Login URL](https://help.salesforce.com/s/articleView?id=xcloud.getstart_login_urls.htm&release=264.0.0&type=5 "If you're an admin or developer, make sure that you use the correct login URL for the instance that you want to access.").

## I got locked out of my account after too many login attempts.

Contact your Salesforce admin, or wait until the lockout period expires and try again.

To log in after being locked out, you must answer your security question. If you don’t know the answer, contact your admin. After your admin helps you log in, [change your security question](https://help.salesforce.com/s/articleView?id=xcloud.user_security_question.htm&language=en_US).

## I forgot my password.

From a browser, reset your password using the Forgot password link on the login page. Salesforce prompts you to enter your username, and then prompts you to answer your security question. When you answer the question, Salesforce emails you a link to set up a new password.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note You can’t reset your password in the Salesforce mobile app.

If the password reset link in the email is expired, request a new password reset. See [Salesforce ‘Reset Password’ Link Is Expired](https://help.salesforce.com/s/articleView?id=000386502&type=1&language=en_US).

If you can’t use the Forgot password link, you don’t know your username, or you don’t know the answer to your security question, contact your admin.

## I’m having trouble with multi-factor authentication (MFA).

Most Salesforce orgs require MFA, meaning that when you log in, you must provide an extra layer of identity verification, using one of these methods.

- Salesforce Authenticator
- Third-party authenticator apps such as Google Authenticator
- Built-in authenticators such as Touch ID, Face ID, and Windows Hello
- U2F and WebAuthn security keys
- One-time passwords (OTPs) sent via email and SMS

If you’re having trouble with MFA, see [Common multi-factor authentication (MFA) troubleshooting](https://help.salesforce.com/s/articleView?id=000389576&type=1&language=en_US). For issues specific to Salesforce Authenticator, see [Salesforce Authenticator Troubleshooting](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_troubleshooting.htm&language=en_US).

## I’m not sure what my issue is or it isn’t described here.

See the non-admin section in the [Unable to log in to Salesforce](https://help.salesforce.com/s/articleView?id=000385386&type=1&language=en_US) knowledge article for additional troubleshooting steps, such as unblocking Salesforce cookies from your browser.

If you still can’t log in, contact your admin. If you're an admin, contact Salesforce Customer Support.

- **[Use the Correct Login URL](https://help.salesforce.com/s/articleView?id=xcloud.getstart_login_urls.htm&release=264.0.0&type=5)**  
    If you're an admin or developer, make sure that you use the correct login URL for the instance that you want to access.
- **[Reset Your Forgotten Password](https://help.salesforce.com/s/articleView?id=xcloud.retrieving_forgotten_passwords.htm&release=264.0.0&type=5)**  
    If you forgot your password, you can easily reset it using the forgot password link on the login page. You need your username and access to your email address. You also need your MFA method to verify your identity. In some cases, you're asked to answer your security question instead of using MFA.
- **[Reset Your Password With Your Email Address](https://help.salesforce.com/s/articleView?id=xcloud.reset_forgotten_password_with_email.htm&release=264.0.0&type=5)**  
    If you forgot your password and your username, you can reset the password with the new Use Your Email Address button on the Reset Your Password page. You need your MFA method to verify your identity. In some cases, you're asked to answer your security question instead of using MFA.
- **[Reset Password (Disambiguation)](https://help.salesforce.com/s/articleView?id=xcloud.password_reset_disambiguation.htm&release=264.0.0&type=5)**  
    When you use Salesforce, "reset password" can mean different things. Salesforce users can initiate a process that resets their own password. Administrators of most Salesforce products can reset a password for someone else. Some Salesforce products require authentication that's separate from your Salesforce login credentials.
- **[Reset Your Security Token](https://help.salesforce.com/s/articleView?id=xcloud.user_security_token.htm&release=264.0.0&type=5)**  
    To access Salesforce via a desktop client or via the API from an IP address that’s not in your company’s trusted IP range, use a security token. A security token is a case-sensitive alphanumeric code. Depending on how you access Salesforce, you either append the security token to your password or enter it in a separate field in a client application.
- **[Update Your Token in Salesforce Outlook Edition](https://help.salesforce.com/s/articleView?id=xcloud.user_security_token_outlook.htm&release=264.0.0&type=5)**  
    After you reset your security token in Salesforce, you can update your token in Salesforce Outlook.
- **[Update Your Token in Connect Offline, Connect for Office, and Data Loader](https://help.salesforce.com/s/articleView?id=xcloud.user_security_token_connect.htm&release=264.0.0&type=5)**  
    After you received your new Salesforce security token, you can update your token in Connect Offline, Connect for Office, and Data Loader.
- **[Grant Login Access](https://help.salesforce.com/s/articleView?id=xcloud.granting_login_access.htm&release=264.0.0&type=5)**  
    If you need help resolving a problem, you can grant a Salesforce administrator or a support representative login access to your account.