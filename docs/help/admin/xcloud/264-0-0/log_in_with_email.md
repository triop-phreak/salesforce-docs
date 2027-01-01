---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73203111a21611910aab94ac8146637dfa5f40d19bc35cf02868cfe6b8425bd7
title: Log In with Your Email Address
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/log_in_with_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.log_in_with_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3a90e83237aaafeeac3670ce9465a8858cad44eaec37b20fc61353da81f8535
description: Enter your email address instead of your username to access your Salesforce user account. If you have more than one user account, select the one you want. Then log in the way you usually do, whether that's with a password, a passkey, or your company's identity provider.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Log In with Your Email Address

Enter your email address instead of your username to access your Salesforce user account. If you have more than one user account, select the one you want. Then log in the way you usually do, whether that's with a password, a passkey, or your company's identity provider.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

Each Salesforce user account includes a valid username and an active email address. Usernames must be formatted like an email address, so some users have a username that’s identical to their email address and some don’t. Because you know your email address and Salesforce requires you to add it to your account, why not use that to log in instead of a potentially random username?

When you enter your email address, Salesforce detects how you log in. If you've [registered a passkey](https://help.salesforce.com/s/articleView?id=xcloud.register_built_in_authenticator.htm&language=en_US), you can log in with just your email address and your fingerprint, face, or security key. You don't need to remember or type a password. Together with phishing-resistant multi-factor authentication (MFA), passkeys give you a login that's both more secure and easier to use.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note

If you use a shared email address or you can’t receive messages sent to your email address, continue to log in by using your username.

If your email address is protected by [Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_overview.htm&language=en_US) or if you have the Prevent login with login.salesforce.com and welcome.salesforce.com setting turned on, you can't log in with your email address.

If you have only one login method, Salesforce redirects you to the corresponding login experience. If you have more options, Salesforce shows them so you can select one.

If you use single sign-on (SSO), the service sends you to your identity provider to complete the login process.

The option to log in with your email address is easier, because you don't need to remember a unique username. Email-based login helps with password reset as well. Without a username, the password reset flow requires the email address you use for verification. Log in with email supports single sign-on and improves the mobile app login experience.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note Log in with email is available only for human users logging in through the UI of login.salesforce.com and test.salesforce.com. Integration users and service user accounts can't log in with an email address. Email login doesn't affect API logins or My Domain.

To access the Log In with Email page from the log in with username page, click **Log In with Email**. If you always log in with your email address, keep using welcome.salesforce.com or your normal login method.

To maintain login tests that use a username, change the login URL to `login.salesforce.com/?login=1`. This is useful for automated testing and synthetic users. Otherwise, set up tests with My Domain.

- **[Locate Your Email Address and Username](https://help.salesforce.com/s/articleView?id=xcloud.locate_email_and_username.htm&release=264.0.0&type=5)**  
    Every user account has both an email address and a username that’s formatted to look like an email address. It can be confusing to keep track of these values, but you can look them up in your account settings.
- **[Log In with an Email Address Associated with One Account](https://help.salesforce.com/s/articleView?id=xcloud.access_a_single_org.htm&release=264.0.0&type=5)**  
    Log in to your Salesforce user account with your email address.
- **[Log In with an Email Address Associated with Multiple Accounts](https://help.salesforce.com/s/articleView?id=xcloud.access_multiple_orgs.htm&release=264.0.0&type=5)**  
    Confirm your email address with a verification code, choose the Salesforce user account, and log in.
- **[Add an Email Address](https://help.salesforce.com/s/articleView?id=xcloud.add_an_email_address.htm&release=264.0.0&type=5)**  
    When you log in with your email address again, the page lists previous email addresses that you signed in with. You can choose an email address from the list or log in with a different email address.