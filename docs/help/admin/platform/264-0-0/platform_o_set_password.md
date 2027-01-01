---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c38d722abbaede5da849885d3ae361b2f832ad40b5847ec6bef429607af4163f
title: Configure Password Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_o_set_password.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_o_set_password.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b1e0e0dffa0d64257d60cd74f6c18816eee57ac68350fb4abbb26731c5623f5
description: Master Admins can configure and update password settings including the password expiration policy and password reuse policy. Admin users can see the configured settings while the settings aren't visible to nonadmin users.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Configure Password Settings

Master Admins can configure and update password settings including the password expiration policy and password reuse policy. Admin users can see the configured settings while the settings aren't visible to nonadmin users.

Changes to password settings affect all the regions in the account. Therefore, any Master Admin can make changes, no matter what region they're the Master Admin of. We recommend having a single Master Admin user across all regions in the account.

1. Click the Security icon to open the Security Page.
2. Scroll down to the Authentication Method section.
3. Click Edit in the In the Authentication Method card. The Password settings will appear on the right of the screen.
4. In the Password expiration drop-down, select how often users must change their passwords: never, every month, every three months, every six months, or once a year.
5. In the Number of previous passwords to deny drop-down menu, select how many previous passwords a new password is compared against. The previous passwords must be different from: no previous password, three passwords, five passwords, or 10 passwords.
6. To turn on MFA select Enable Multi Factor Authentication. The next time your users log in to the account, they'll be prompted to enroll in an authentication method.
7. Click Save.

In the Password Settings page you can also enable Multi Factor Authentication.