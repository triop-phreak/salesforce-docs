---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53158ae4478f4672f241d7c408a77318cad17959853ca6752ca6ffb178af3ba6
title: New Account Manager Password Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_am_password_requirements_je.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_am_password_requirements_je.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f41059737d084ded01c7c7c314034a4ac66b8b27310c12662699487d4f4c834
description: For stronger passwords and better security, The password requirements for Account Manager are changing.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# New Account Manager Password Requirements

For stronger passwords and better security, The password requirements for Account Manager are changing.

**When:** These upcoming changes aren't part of this release. We're announcing this change in advance so that you're aware of these changes.

**How:** New password requirements will be as follows:

- Must be at least 12 characters long. (The number of characters can be configured on the organization level and must always be equal to or greater than 12)
- Must not reuse any of the 4 previous passwords. (The number of previous passwords can be configured on organization level and must always be equal to or greater than 4)
- Minimum complexity must include three out of four - numbers, symbols, lower case, upper case
- Must not include part of your name or username or UUID

Existing and unexpired, passwords are not impacted with above new password requirements. This change will be enforced when a password is reset or changed.