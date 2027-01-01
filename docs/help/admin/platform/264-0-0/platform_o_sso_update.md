---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 971dcdc4a7f50c1ea88f7c35be593e16eb0b9611eb10f8d021e9702e29124621
title: Update SSO Credentials
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_o_sso_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_o_sso_update.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a898fadf3946c185acdef0a5a81ad810ddae5d9af8e4a857a7209bd23e6cbd84
description: When you update your identity provider issuer and/or certificate, the new credentials won’t be active until a user logs in with IdP.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Update SSO Credentials

When you update your identity provider issuer and/or certificate, the new credentials won’t be active until a user logs in with IdP.

The Master Admin user who created the change will be able to access the account with their username and password until SSO is activated. They will need to reset their password on the sign in page in order to set up their password. If MFA was enabled before switching to SSO, then it will apply until SSO is activated.

1. Click the Security icon at the bottom left corner of the screen to open the Security Page.
2. Scroll down to the Authentication Method section.
3. In the Authentication Method card, click View details. The SSO Settings opens on the right of the screen.
4. Click Edit.
5. Update the SSO settings and click Next. It might take a few minutes to verify your settings.
6. Once verified, the IdP Parameters are displayed.
7. In order to complete the setup, log out and log back in to the Own Data Platform with your IdP.

If no users in your account have logged in within 48 hours, SSO isn't activated and your account is locked. Contact support for assistance.