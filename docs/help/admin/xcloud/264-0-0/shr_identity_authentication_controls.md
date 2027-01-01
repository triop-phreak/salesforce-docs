---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3aee150c105221f0b9ee09d2e450a9f593a7c6399d61559bb050b93a33618ca0
title: Review Identity and Authentication Controls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_identity_authentication_controls.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_identity_authentication_controls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fb4f6b892b001162f1d769617c5cf572a49b2b2b0bb97bcda1a2e11ec31c2d0
description: Learn about identity and authentication controls.
products:
  - Security
release: "264"
---
# Review Identity and Authentication Controls

Learn about identity and authentication controls.

- **[Review Single Sign-On Controls](https://help.salesforce.com/s/articleView?id=xcloud.shr_single_sign_on.htm&release=264.0.0&type=5)**  
    Single Sign-On (SSO) is a foundational security control in Salesforce that enables centralized, enterprise-grade identity management while reducing reliance on local credentials.
- **[Review Multi-Factor Authentication Controls](https://help.salesforce.com/s/articleView?id=xcloud.shr_multi_factor_authentication.htm&release=264.0.0&type=5)**  
    Multi-factor authentication (MFA) is a secure authentication method that requires users to verify their identity with a second piece of evidence (or factor) in addition to their password.
- **[Authentication Provider Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_auth_providers.htm&release=264.0.0&type=5)**  
    In Salesforce, an authentication provider is used when you want Salesforce to let users log in using their credentials from another service.
- **[Identity Provider Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_identity_provider.htm&release=264.0.0&type=5)**  
    Configure Salesforce as an Identity Provider (IdP) when you want Salesforce to be the "source of truth."
- **[Identity Verification Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_identity_verification.htm&release=264.0.0&type=5)**  
    The control objective of Identity Verification settings in Salesforce is to enforce risk-based authentication by requiring users to provide secondary proof of identity whenever their login context changes.
- **[OAuth and OpenID Connect Settings Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_oauth_and_openid_connect_settings.htm&release=264.0.0&type=5)**  
    OAuth is primarily used to provide secure, delegated access to the platform's data for external applications.
- **[Single Sign-On Settings Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_single_sign_on_settings.htm&release=264.0.0&type=5)**  
    Single Sign-On centralizes authentication by allowing users to access Salesforce and integrated applications using a trusted identity provider.
- **[Session Security Level Policies Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_session_security_level_policies.htm&release=264.0.0&type=5)**  
    The control objective of High-Assurance Session Security is to enforce "Step-up Authentication" for high-risk operations.
- **[Authenticate Experience Cloud Site Users Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_authenticate_experience_cloud_site_users.htm&release=264.0.0&type=5)**  
    The control objective of enabling SAML-based SSO for Experience Site users is to centralize external identity management.
- **[Single Logout Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_single_logout.htm&release=264.0.0&type=5)**  
    Configure Single Logout on applicable user cases for connections with external applications or identity providers.
- **[Login Access Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_login_access.htm&release=264.0.0&type=5)**  
    Salesforce allows Salesforce admin to set up your org to allow Salesforce support users, partner support users, or subscribers to log in to a Salesforce org as another user.
- **[Manage User Passwords Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_manage_user_passwords.htm&release=264.0.0&type=5)**  
    Password Policies in Salesforce are to enforce robust authentication standards—such as complexity, length, and expiration—to prevent unauthorized access via "Brute Force" or "Credential Stuffing" attacks.
- **[Lightning Login for Password-Free Login Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_lightning_login_for_password_free_logins.htm&release=264.0.0&type=5)**  
    The control objective of restricting Lightning Login to only users with the specific "Lightning Login User" permission is to make sure that passwordless authentication is deployed as a privileged, granular access method rather than an org-wide default.
- **[Manage Salesforce User Identities with SCIM Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_manage_salesforce_user_identities_with_scim.htm&release=264.0.0&type=5)**  
    Managing Salesforce user identities with SCIM (System for Cross-domain Identity Management) helps to automate the entire user lifecycle.
- **[Review Session Security Settings](https://help.salesforce.com/s/articleView?id=xcloud.shr_session_security_settings.htm&release=264.0.0&type=5)**  
    Learn about session security settings.
- **[Review Limit Interactions with External URLs and Origins](https://help.salesforce.com/s/articleView?id=xcloud.shr_limit_interactions_with_external_urls_and_origins.htm&release=264.0.0&type=5)**  
    Learn about limiting interactions with external URLs and origins.
- **[Limit Login IP Ranges Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_limit_login_ip_ranges.htm&release=264.0.0&type=5)**  
    Login IP Ranges at the profile level is to enforce zero trust boundary by restricting Salesforce access to only authorized, company-controlled network environments (like a corporate VPN or office IP).