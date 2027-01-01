---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f4e063d8059b9fe8c103abd2b1ece32795d8a77e398b25903babd98e5dde67e
title: Security Settings and Tools for Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_security_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_security_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fe22e8d781fbb502f9c3683f4da9d9fb4760c903a3adbc62ced32a94cb79aa4
description: Security Settings include parameters for session timeout, username and password conventions, and lockout logic. These features help improve the security of your account.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Security Settings and Tools for Marketing Cloud Engagement

Security Settings include parameters for session timeout, username and password conventions, and lockout logic. These features help improve the security of your account.

## Session Settings

Session Timeout controls how long Marketing Cloud Engagement remains open in a browser before it logs the user out. Setting a short session timeout makes it harder for unauthorized users to access your account. For example, if you log in and then walk away from the computer, the session times out. We recommend a timeout value of 20 minutes.

## Username and Logins

The Login Expires After Inactivity setting prevents users from logging in after the number of days that you select. For example, if you select 90 days and a user tries to log in after 90 days of inactivity, the user can’t log in or reset their password. To reinstate access, reset their login information. This setting helps prevent unauthorized users from exploiting old accounts. We recommend a time period of 90 days or fewer. However, this setting isn’t recommended for accounts with API users. If you turn on this account-wide setting, API users must log in to the UI to prevent their logins from expiring.

The Invalid Logins Before Lockout determines how many chances a user gets to enter the correct password for a username. Too many incorrect attempts require the user to reset the password. This setting helps prevent unauthorized users from repeatedly guessing a password. When an account is locked, the user can’t access their account or request an activation code until the administrator unlocks their account. We recommend allowing three login attempts.

The Minimum Username Length setting determines how many characters a username must include. A longer username makes guessing the value more difficult. We recommend eight characters or more.

## Multi-Factor Authentication

Use [multi-factor authentication](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_mfa.htm&release=264.0.0&type=5 "Multi-factor authentication (MFA) enhances the Marketing Cloud Engagement login process by adding a layer of protection against common security threats, including phishing attacks, credential stuffing, and account takeovers. With MFA, a user provides two factors to prove their identity—their username and password plus a supported verification method—before they can log in. If a user’s credentials are compromised, the additional factor helps prevent unauthorized access.") (MFA) to add a layer of protection against common security threats, such as phishing attacks, credential stuffing, and account takeovers. After you turn on MFA, each account user must register at least one verification method.

For the highest level of security, use a phishing-resistant MFA (PR-MFA) method, such as a physical security key or a platform authenticator. Admins are required to use PR-MFA to log in.

## Step-Up Authentication

When admins perform critical tasks, they’re prompted to reauthenticate with MFA. For example, an admin is prompted to authenticate when they edit the security settings for an account.

## Password Policies

The Minimum Password Length setting determines the number of characters a password must contain. The Password Complexity setting determines the types of characters that must appear in the password.

A longer password makes guessing the value more difficult due to an increased number of possibilities. For example, if a password is one letter long, there are only 52 possibilities to guess due to that number of lower-case and upper-case letters. However, a two-letter password creates 2,704 possible combinations. The longer the password, the more difficult it becomes to guess. Add in the possibilities from numbers and special characters, and the difficulty of guessing the password goes up. We recommend a minimum password length of 8 characters or more.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_tip.png)

Tip To encourage your users to create longer passwords, ask them to develop a passphrase that includes multiple words. For example, the passphrase How\_do\_I\_love\_thee,\_let\_me\_count\_the\_ways:123 includes 45 characters, including numbers and symbols, but it remains easy to remember.

The Enforce Password History setting determines how frequently a user can reuse a password. The User Passwords Expire In setting determines how often users must set a new password.

Some users include a number in their password and increment the value, but this technique doesn’t create a secure password. Setting a password expiration period that is too short can encourage this behavior and other problematic behavior. A shorter expiration provides more security only if it doesn’t cause users to compromise their passwords. We recommend setting the Enforce Password History value to 8 or more, and setting the User Passwords Expire value to 90 days.

The Exclude FTP Users from Password Expiration option exempts FTP users from regular password changes. If you turn on this feature, we recommend FTP users frequently change their password.

To send a user a notification email when a password change occurs, select Send Password Change Confirmation Email. This setting can help users identify suspicious activity on their account. We recommend that you turn on this feature.

## Data Export Settings

When you turn on the Enforce Export Email Allowlist setting, Marketing Cloud Engagement exports data only to email addresses on an allowlist. This setting prevents unauthorized or accidental leaking of customer information. We recommend that you turn on this feature.

## Connection Security

Connection Security provides visibility on the security protocols used to access Marketing Cloud Engagement. This section shows the connection types that can to connect to the system by using TLS 1.2.

## Enterprise and Agency Security Settings Inheritance

Any new business unit created in an Enterprise or Enterprise 2.0 account inherits the security settings from the parent account. This inheritance also applies to child accounts created in an Agency account. All security settings continue to inherit from the parent account to the child account until you change any security setting on the child account. At that point, the inheritance ends and the child account no longer updates security settings based on changes at the parent level. You can’t reinstate the inheritance after a security change breaks it.

## Audit Trail

To turn on data collection for audit logging in your account, select **Enable Audit Trail Data Collection**. This feature collects audit logging in two separate reports available after you turn on this feature. Use this information to evaluate security-related and auditable events that occur in your account. View Audit Trail records either through Automation Studio data extracts or through REST API extracts.

- **[Marketing Cloud Engagement Data Protection and Privacy Tools](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_data_protection_privacy.htm&release=264.0.0&type=5)**  
    Learn more about the Marketing Cloud Engagement tools that can help you comply with data protection and privacy requirements.
- **[Password Management](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_password_management.htm&release=264.0.0&type=5)**  
    Learn how to reset lost or forgotten passwords in Marketing Cloud Engagement by using the password management feature.
- **[Single Sign-On Authentication Using SAML 2.0 for Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_single_sign_on_authentication_via_saml_2.htm&release=264.0.0&type=5)**  
    You can configure a third-party identity provider (IdP) to authenticate your users to Marketing Cloud Engagement. Each account supports one SAML key.
- **[Modify Security Settings](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_modify_security_settings.htm&release=264.0.0&type=5)**  
    An admin can modify security settings in Setup for Marketing Cloud Engagement.
- **[Multi-Factor Authentication for Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_mfa.htm&release=264.0.0&type=5)**  
    Multi-factor authentication (MFA) enhances the Marketing Cloud Engagement login process by adding a layer of protection against common security threats, including phishing attacks, credential stuffing, and account takeovers. With MFA, a user provides two factors to prove their identity—their username and password plus a supported verification method—before they can log in. If a user’s credentials are compromised, the additional factor helps prevent unauthorized access.
- **[Login IP Allowlist](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_ip_allowlist.htm&release=264.0.0&type=5)**  
    Prevent users from unauthorized IP addresses from accessing your Marketing Cloud Engagement accounts.
- **[IP Addresses for Inclusion on Allowlists in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_es_ip_addresses_for_inclusion.htm&release=264.0.0&type=5)**  
    Add the Salesforce IP address to your allowlists so that your users can process login authentication requests. Allowing the entire set of IP addresses avoids unintended service disruptions caused by movement between primary and secondary instances.
- **[Export Email Allowlist](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_export_email_allowlist.htm&release=264.0.0&type=5)**  
    The export email allowlist contains email addresses and domains that are allowed to receive data exports from your Marketing Cloud Engagement account.
- **[Audit Trail](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_audit_trail.htm&release=264.0.0&type=5)**  
    View Marketing Cloud Engagement access and activity records with Audit Trail. Pull Audit Trail records in Automation Studio data extracts or by using REST API. Analyze the information from Audit Trail in your preferred tools or archive it for later reference.
- **[Marketing Cloud Engagement Shield](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_mc_shield.htm&release=264.0.0&type=5)**  
    Use Shield to protect your data and gain insights into who accesses that data. Shield combines security products to provide trusted encryption solutions with advanced Audit Trail functionality.
- **[Data at Rest Encryption in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_data_encryption.htm&release=264.0.0&type=5)**  
    Use Data at Rest Encryption to help meet compliance and regulatory requirements without modifying application code. Contact your account executive for more information about enabling Data at Rest Encryption.
- **[Field-Level Encryption in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_field_level_encryption.htm&release=264.0.0&type=5)**  
    To facilitate compliance with corporate privacy policies, regulatory requirements, and contractual obligations for handling private data, enable encryption at rest for the field-level data in your data extensions. When you enable this feature, you can still use encrypted data in your messages. Marketing Cloud Engagement decrypts encrypted fields at send time.
- **[Tokenized Sending](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_tokenized_sending1.htm&release=264.0.0&type=5)**  
    Use Tokenized Sending to send contact data that is too sensitive to store in your Marketing Cloud Engagement database. You can take information from your own data systems and transmit it via API for use at send time.
- **[Step-Up Authentication](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_security_step-up_auth.htm&release=264.0.0&type=5)**  
    Step-up authentication is the process of reauthenticating with multi-factor authentication before performing specific tasks. In accounts where admins can log in with a username and password, Marketing Cloud Engagement enforces step-up authentication when an admin tries to make certain critical changes. For example, an admin must reauthenticate before they can edit the security settings for an account.