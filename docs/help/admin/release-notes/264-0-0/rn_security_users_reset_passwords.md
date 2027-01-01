---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c52b163d7c557670535d36323f68cea4d2aee1825b1f794e6d490e3295b3beee
title: Security Enhancements May Require Users to Reset Passwords
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_users_reset_passwords.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_users_reset_passwords.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c3970a5de3f69f08f881f8e8fffb2aeb23fd15d7dea3a26191693456caac960
description: Because the security of your data is our number one priority, Salesforce is enhancing login security. If we detect a security-related issue with a user’s login information, such as credential stuffing, we revoke all of the affected user’s active sessions and refresh tokens and initiate a forced password reset. In addition, the user receives an automated email with instructions to reset their password.
products:
  - Cross Cloud
release: "264"
---
# Security Enhancements May Require Users to Reset Passwords

Because the security of your data is our number one priority, Salesforce is enhancing login security. If we detect a security-related issue with a user’s login information, such as credential stuffing, we revoke all of the affected user’s active sessions and refresh tokens and initiate a forced password reset. In addition, the user receives an automated email with instructions to reset their password.

**Where:** This change applies to Lightning Experience and Salesforce Classic (not available in all orgs) in Enterprise, Performance, Unlimited, and Developer editions.

**How:** Users may contact their admin for help with resetting their password. To reset a user’s password as an admin, go to **Setup**, use the **Quick Find** box to find and select **Users**, select the user’s name, and click **Reset Password**. The user receives an email that contains a link and instructions to reset the password. Review [considerations for resetting passwords](https://help.salesforce.com/s/articleView?id=xcloud.resetting_and_expiring_passwords.htm&type=5&language=en_US).

#### See Also

- [_Salesforce Help:_ Reset Passwords for Your Users](https://help.salesforce.com/s/articleView?id=xcloud.resetting_and_expiring_passwords.htm&language=en_US)
- [_Salesforce Help:_ Reset Your Forgotten Password](https://help.salesforce.com/s/articleView?id=xcloud.retrieving_forgotten_passwords.htm&language=en_US)
- [_Knowledge Article:_ System Administrator Guide: Reset Multiple User Passwords in Bulk](https://help.salesforce.com/s/articleView?id=000384753&type=1&language=en_US)