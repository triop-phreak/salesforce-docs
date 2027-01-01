---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a415c45f492eb318a4cc7c05042a8df9f4d2a19d4ee913514dc4851d85a633e
title: User Authentication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_user_authentication.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_user_authentication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 891d8d338f77649ec5e4fb2dbf3655f44f9f11ad3cb615aae3f35eec1756f6d6
description: Authentication protects access to Salesforce by making sure that users are who they say they are. Enhance security for direct Salesforce logins with features such as multi-factor authentication (MFA), passwordless login with passkeys, certificate-based authentication, and Lightning Login. Use single sign-on (SSO) to enable users to log in to Salesforce from a third party, such as Google.
products:
  - Security
release: "264"
---
# User Authentication

Authentication protects access to Salesforce by making sure that users are who they say they are. Enhance security for direct Salesforce logins with features such as multi-factor authentication (MFA), passwordless login with passkeys, certificate-based authentication, and Lightning Login. Use single sign-on (SSO) to enable users to log in to Salesforce from a third party, such as Google.

- **[Multi-Factor Authentication for Salesforce Orgs](https://help.salesforce.com/s/articleView?id=xcloud.security_overview_2fa.htm&release=264.0.0&type=5)**  
    Multi-factor authentication (MFA) is a secure authentication method that requires users to verify their identity with a second piece of evidence (or factor) in addition to their password. To protect users from security threats like phishing, credential stuffing, and account takeovers, Salesforce requires MFA for all logins to Salesforce products. MFA is both technically and contractually required. These requirements apply equally to direct logins with a Salesforce username and password and to logins via single sign-on (SSO). Salesforce provides MFA functionality for all Salesforce products.
- **[Single Sign-On](https://help.salesforce.com/s/articleView?id=xcloud.sso_about.htm&release=264.0.0&type=5)**  
    Single sign-on (SSO) is an authentication method that enables users to access multiple applications with one login and one set of credentials. For example, after users log in to your org, they can automatically access all apps from the App Launcher. You can set up your Salesforce org to trust a third-party identity provider to authenticate users. Or you can configure a third-party app to rely on your org for authentication.
- **[Passwordless Login with Passkeys](https://help.salesforce.com/s/articleView?id=xcloud.identity_passkey_login.htm&release=264.0.0&type=5)**  
    Set up a fast, easy, and phishing-resistant login process for your employees. With passwordless login via passkeys, internal users log in by using a built-in authenticator (such as Touch ID or Windows Hello) or a security key.
- **[Lightning Login for Password-Free Logins](https://help.salesforce.com/s/articleView?id=xcloud.security_ll_overview.htm&release=264.0.0&type=5)**  
    Say goodbye to the hassle of weak passwords, forgotten passwords, and locked-out accounts. With Lightning Login, you can give your users the enhanced speed, convenience, and security of password-free logins.
- **[Certificate-Based Authentication](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth.htm&release=264.0.0&type=5)**  
    In addition to authentication methods like single sign-on, Salesforce provides certificate-based authentication, which you can configure to authenticate your Salesforce users with unique PEM-encoded X.509 certificates.