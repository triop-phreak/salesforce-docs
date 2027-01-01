---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 605d7fbee5fb4feae4ce8e65363c39c2025f73a613298a5c207435a1a0c3de13
title: Disable Single Sign-On (SSO)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_o_sso_disable.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_o_sso_disable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f71fe4aed00e3b1d854fe3e2fdc9f8be5d32008f5d242c3e48e4d729c4780935
description: Disabling Single Sign-On (SSO) requires a shift to password authentication. Upon disabling SSO, you must configure password expiration settings, the number of previous passwords to deny, and whether to enable MFA.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Disable Single Sign-On (SSO)

Disabling Single Sign-On (SSO) requires a shift to password authentication. Upon disabling SSO, you must configure password expiration settings, the number of previous passwords to deny, and whether to enable MFA.

1. Click the Security icon in the bottom left corner of the screen to open the Security Page.
2. Scroll down to the Authentication Method section.
3. Click Change to Password.
    
    The Password Settings will open on the right of the screen.
4. Configure your password settings and click Save.

The next time a user from your account attempts to log in, they'll be forced to reset their password.