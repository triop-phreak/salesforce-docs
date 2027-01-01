---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1201e8a67ff0d08e5dd0887ef09889a2cd1aeaa9c4927c5312fa8f8adaa0981
title: Monitor and Audit Security in Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_audit.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_audit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f75cbd6583971eff52f8ed40541ccbcb52c529e2fe28205e4e74377de275f9e6
description: Salesforce security is an ongoing practice. Audit changes to your org’s security, including field and setup changes. Track user logins, mobile device access, and user identity verification events.
products:
  - Security
release: "264"
---
# Monitor and Audit Security in Salesforce

Salesforce security is an ongoing practice. Audit changes to your org’s security, including field and setup changes. Track user logins, mobile device access, and user identity verification events.

- **[Monitor Setup Changes with Setup Audit Trail](https://help.salesforce.com/s/articleView?id=xcloud.admin_monitorsetup.htm&release=264.0.0&type=5)**  
    Setup Audit Trail tracks the recent setup changes that you and other admins make. Audit history is especially useful when there are multiple admins.
- **[Monitor Login History](https://help.salesforce.com/s/articleView?id=xcloud.users_login_history.htm&release=264.0.0&type=5)**  
    As an admin, you can monitor all attempts to log in to Salesforce and to your Experience Cloud sites. The Login History page shows up to 20,000 records of user logins for the past 6 months. To see more records, download the information to a CSV or GZIP file.
- **[Monitor Identity Verification History](https://help.salesforce.com/s/articleView?id=xcloud.security_verification_history.htm&release=264.0.0&type=5)**  
    Use Identity Verification History to monitor and audit up to 20,000 records of your org users’ identity verification attempts from the past 6 months. For example, when a user successfully provides a time-based, one-time password (TOTP) as proof of identity during multi-factor authentication (MFA), that information is recorded in Identity Verification History.
- **[See How Your Users Verify Their Identity](https://help.salesforce.com/s/articleView?id=xcloud.security_monitor_verification_methods.htm&release=264.0.0&type=5)**  
    To see who's using which identity verification methods, customize a list view of your users or create an Identity Verification Methods report.Use custom reports to spot patterns in identity verification behavior for your org or Experience Cloud site.
- **[Field History Tracking](https://help.salesforce.com/s/articleView?id=xcloud.security_field_history_tracking.htm&release=264.0.0&type=5)**  
    To maintain an audit trail of who changed what and when, use Field History Tracking. Select the standard and custom object fields to track.
- **[Monitor Debug Logs](https://help.salesforce.com/s/articleView?id=xcloud.code_monitoring_debug_logs.htm&release=264.0.0&type=5)**  
    Set trace flags to trigger logging for users, Apex classes, and Apex triggers in the Developer Console or in Setup. Monitor the resulting logs to diagnose problems in your org.
- **[Mobile Device Tracking](https://help.salesforce.com/s/articleView?id=xcloud.security_device_management.htm&release=264.0.0&type=5)**  
    Mobile Device Tracking gives you greater control over your data security. You can track and monitor which mobile devices access your Salesforce org. You can revoke access from lost and stolen devices. And you can build processes and policies to define how devices access your org, such as requiring an approval request from the device before authorizing a login.