---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 425ab2fcddac68da9ad378c7794e8cb7f72341e947bfb543e341ef0f6517d3ef
title: New Account Manager Password Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_am_changing_password_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_am_changing_password_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56fc2f2aba1b0c20a9a17758116ed67bdd2957b36f514f1b14a078eeb921332b
description: For stronger passwords and better security, we're revising password requirements in Account Manager.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# New Account Manager Password Requirements

For stronger passwords and better security, we're revising password requirements in Account Manager.

**When:** These upcoming changes aren't part of this release. We're announcing this change in advance so that you're aware of these changes.

New password requirements are as follows:

- Must be at least X characters long. (X can be configured on organization level and must always be equal to or greater than 12)
- Must not reuse any of the Y previous passwords. (Y can be configured on organization level and must always be equal to or greater than 4)
- Minimum complexity must include three out of four - numbers, symbols, lower case, upper case
- Must not include part of your name or username or UUID

Existing or unexpired, passwords aren't impacted with above new password requirements. The new password requirements are enforced when a password is reset or changed.