---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c60f736072872d2c7f76100c2b8ecf250b997459e7b7c5a1aae411060e5b22f8
title: New Account Manager Password Requirements for API Client
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/account_manager_rn_new_account_manager_password_req_api_client.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_new_account_manager_password_req_api_client.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee47b662a3f00d4d11406f67f2713a662c6ae96fee66a5693228ef8cea8c426a
description: For stronger passwords and better security, new password requirements are now enforced for Account Manager API Clients.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# New Account Manager Password Requirements for API Client

For stronger passwords and better security, new password requirements are now enforced for Account Manager API Clients.

The new password requirements are:

- Must be at least 12 characters long. (You can configure the number on the organization level. The number must always be equal to or greater than 12)
- Minimum complexity must include three out of four - numbers, symbols, lower case, upper case.
- Must not include part of your name or username or UUID.

Existing passwords aren't impacted. The new password requirements are enforced when a password is changed.