---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 232ee1579faa3ac6738dcd7f2ce6e86a10c48486630bfdc1550bb1b84c70542c
title: Request Login Access from Subscribers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/lma/lma-requesting-login-access.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-requesting-login-access.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a90f6806ed416276592f3d82d203b725acf6184a9b7aedfe462eb6c04c6947df
products:
  - AppExchange
---

# Request Login Access from Subscribers

To log in to a subscriber org, first request login access from the subscriber.

Ask the subscriber to enable either **Grant Account Login Access** or **Grant Login Access**. If they don’t see your company listed, one of the following applies.

- A system admin disabled the ability for non-admins to grant access.
- The user doesn’t have a license for the package.
- The package is licensed to the entire org. In this scenario, only an admin with the Manage Users permission can grant access.
- The org setting **Administrators Can Log in as Any User** is enabled.

**note:** When the org setting **Administrators Can Log in as Any User** is disabled, login access is granted for a limited amount of time, and the subscriber can revoke access at any time.

Any changes you make while logged in as a subscriber are logged in the subscriber org’s audit trail.
