---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46aa340c82d020d6d5f5cc3aced5937842660130ad5896fa5c104d17738ba9b6
title: Security
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mce_parent_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mce_parent_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06ecad1ac92752e913e1cb47bb7e31891d7eecad89e7257f1c49c3e4e2b86095
description: Marketing Cloud Engagement introduces several security enhancements to help you protect your account and data. These updates include a consolidated security dashboard for monitoring health scores, logging of Data Extension access in Advanced Audit Trail, and support for phishing-resistant multi-factor authentication (PR-MFA) methods, such as Touch ID and Face ID. Admins can also manage login allowlists by using recommended IP ranges. Step-up authentication protects against unauthorized access by requiring admins to reauthenticate before performing critical security tasks. A summary dashboard provides at-a-glance information about the API client secrets for your installed packages, and client secrets are revoked automatically if they’re compromised.
products:
  - Cross Cloud
release: "264"
---
# Security

Marketing Cloud Engagement introduces several security enhancements to help you protect your account and data. These updates include a consolidated security dashboard for monitoring health scores, logging of Data Extension access in Advanced Audit Trail, and support for phishing-resistant multi-factor authentication (PR-MFA) methods, such as Touch ID and Face ID. Admins can also manage login allowlists by using recommended IP ranges. Step-up authentication protects against unauthorized access by requiring admins to reauthenticate before performing critical security tasks. A summary dashboard provides at-a-glance information about the API client secrets for your installed packages, and client secrets are revoked automatically if they’re compromised.

- **[Monitor the Security Posture of Your Account with the Security Dashboard](https://help.salesforce.com/s/articleView?id=release-notes.rn_mce_security_dashboard_view.htm&release=264.0.0&type=5)**  
    Get a single view of security settings for your Marketing Cloud Engagement account with the Security Dashboard. View an overall health score, review security factors grouped by category, and identify high-priority improvements, all in one place. To share your security posture with stakeholders, export a branded PDF report.
- **[Monitor Data Extension Access Events with Advanced Audit Trail](https://help.salesforce.com/s/articleView?id=release-notes.rn_mce_data_extension_access_monitor.htm&release=264.0.0&type=5)**  
    Advanced Audit Trail now indicates when a user or API consumer views data in a Data Extension for compliance with data privacy regulations such as GDPR. Use audit logs to see which users accessed subscriber data and when they accessed it.
- **[Protect Against Phishing by Using Platform Authentication Systems](https://help.salesforce.com/s/articleView?id=release-notes.rn_mce_platform_authenticator_login.htm&release=264.0.0&type=5)**  
    Strengthen security by using platform-based authentication systems, including Touch ID and Face ID on Apple devices, Windows Hello, or passkeys, to log in to Marketing Cloud Engagement. Platform authentication methods are considered phishing-resistant multi-factor authentication (PR-MFA) systems. Marketing Cloud Engagement also supports other PR-MFA systems, such as authentication with hardware-based devices such as Yubikey.
- **[Configure Your Login Allowlist Based on Recommended IP Ranges](https://help.salesforce.com/s/articleView?id=release-notes.rn_mce_allowlist_recommended_ips_review.htm&release=264.0.0&type=5)**  
    Marketing Cloud Engagement tracks IP addresses used to log in to your accounts over the past six months and provides recommended ranges for your allowlist. After you review the suggested ranges, add IP ranges to your allowlist with a few clicks.
- **[Reauthenticate Using MFA for Security Tasks](https://help.salesforce.com/s/articleView?id=release-notes.rn_mce_step_up_authentication.htm&release=264.0.0&type=5)**  
    Some critical actions, such as changing security settings for an account, require Marketing Admins to reauthenticate. This change doesn’t apply to orgs that use single sign-on.
- **[Update Single Sign-On Accounts to Use MFA](https://help.salesforce.com/s/articleView?id=release-notes.rn_mce_sso_mfa_amr_acc.htm&release=264.0.0&type=5)**  
    Accounts that use single sign-on must implement MFA systems with Authentication Method Reference (AMR) and Authentication Context Class Reference (ACC) claims. This requirement provides the highest level of security between your identity provider and Marketing Cloud Engagement.
- **[Prepare to Rotate Client Secrets for Installed Packages](https://help.salesforce.com/s/articleView?id=release-notes.rn_mce_client_secrets_rotate.htm&release=264.0.0&type=5)**  
    All installed package client secrets that you haven’t rotated since March 25, 2026 expire on September 30, 2026. All client secrets generated after March 25, 2026 have a 180-day expiration period, beginning on the day they’re generated. In the days before each client secret expires, you receive email notifications and see banner notifications in Marketing Cloud Engagement.
- **[Protect Your Integrations with Automatic Client Secret Revocation](https://help.salesforce.com/s/articleView?id=release-notes.rn_mce_compromised_secrets_revoke.htm&release=264.0.0&type=5)**  
    If we detect specific security threats related to an API integration in your account, we automatically revoke the client secret for the installed package. For example, if we detect that a public code repository includes a client secret, we revoke the secret, notify admins by email, and show a notification message in Marketing Cloud Engagement. This feature is enabled by default. Admins can’t turn it off.
- **[Review Client Secret Statuses on the Installed Packages Summary Page](https://help.salesforce.com/s/articleView?id=release-notes.rn_mce_installed_packages_summary_view.htm&release=264.0.0&type=5)**  
    Review the status of active and staged client secrets for each installed package in your account on the Installed Packages page in Setup. For each package, the summary shows the revocation and expiration status for the client secret, the client ID, and the number of days since the last authentication call.
- **[Review New and Upcoming Security Requirements for Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=release-notes.rn_mce_upcoming_security_requirements.htm&release=264.0.0&type=5)**  
    To protect against evolving security threats, Salesforce updates security requirements. Review the newest authentication and login requirements for Marking Cloud Engagement accounts.