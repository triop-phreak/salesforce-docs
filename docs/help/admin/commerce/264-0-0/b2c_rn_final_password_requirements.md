---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c27f730eb741496e8381b6ee81e2df3ec13a409cd284c5e57dbab232d922f1e
title: New Account Manager Password Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_final_password_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_final_password_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ddccee8ddff9bb0aaf7b566e191133e9c6750e67aea6c53c15e24f70f2cd2f44
description: For stronger passwords and better security, we're revising password requirements in Account Manager.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# New Account Manager Password Requirements

For stronger passwords and better security, we're revising password requirements in Account Manager.

The new password requirements are as follows:

- Must be at least 12 characters long. (You can configure the number on the organization level. The number must always be equal to or greater than 12)
- Must not reuse any of the 4 previous passwords. (You can configure the number on the organization level. The number must always be equal to or greater than 4)
- Minimum complexity must include three out of four - numbers, symbols, lower case, upper case
- Must not include part of your name or username or UUID

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note The 12 character requirement is enforced for all users with a shorter minimum password length.

Existing or unexpired, passwords aren't impacted with above new password requirements. The new password requirements are enforced when a password is reset or changed.