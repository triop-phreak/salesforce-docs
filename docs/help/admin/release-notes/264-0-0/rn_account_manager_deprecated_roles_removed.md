---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e843b6eab9597b081f85c5c26eedefcd67c63e01d66907bddc00db3b0e425ae1
title: Deprecated Roles Are Being Removed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_account_manager_deprecated_roles_removed.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_account_manager_deprecated_roles_removed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 889d89b1b64636008ac0532f8e57d3583bb9dba832ae4332fb879467772fb193
description: As the final step in a multi-release cleanup, Account Manager is removing all deprecated roles during the week of September 28, 2026. Removing the deprecated roles doesn’t affect functionality because they no longer provide access to B2C Commerce services. The roles were deprecated in release 1.46.0 and, starting in release 3.7, labeled as deprecated in the UI. In release 3.9, users and API clients were unassigned from the deprecated roles.
products:
  - Cross Cloud
release: "264"
---
# Deprecated Roles Are Being Removed

As the final step in a multi-release cleanup, Account Manager is removing all deprecated roles during the week of September 28, 2026. Removing the deprecated roles doesn’t affect functionality because they no longer provide access to B2C Commerce services. The roles were deprecated in release 1.46.0 and, starting in release 3.7, labeled as deprecated in the UI. In release 3.9, users and API clients were unassigned from the deprecated roles.

**Where:** This change applies to Account Manager for B2C Commerce.

**When:** The deprecated role removal completes during the week of September 28, 2026. After the final removal, Account Manager blocks all processes, including automated ones, from assigning these roles.

**How:** If you still assign any of the deprecated roles through an automated process outside of the UI, update that process.

#### See Also

- [_Salesforce Help_: Removal of Deprecated Roles in Account Manager (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_deprecated_roles.htm&language=en_US)