---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a024248e76fa05ed1fcbf0ddeb358f7a91e27f1091bb1ab71f8acc37ef484fd4
title: Limit API Clients to a Single Organization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_account_manager_single_org_api_clients.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_account_manager_single_org_api_clients.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb8fda61bfea4b4f67d58d9a05af48607229ad65fe337b584da77aa78d37e0ce
description: In the 3.6 release, Account Manager began identifying shared API clients with indicators and warnings. Now, Account Manager enforces single-organization assignment for new API clients. For existing API clients, Account Manager prevents account administrators from adding more organizations. If you have existing API clients assigned to multiple organizations, consider migrating them to single-organization assignments. This practice improves security by reducing the risk of unintended cross-organization access.
products:
  - Cross Cloud
release: "262"
---
# Limit API Clients to a Single Organization

In the 3.6 release, Account Manager began identifying shared API clients with indicators and warnings. Now, Account Manager enforces single-organization assignment for new API clients. For existing API clients, Account Manager prevents account administrators from adding more organizations. If you have existing API clients assigned to multiple organizations, consider migrating them to single-organization assignments. This practice improves security by reducing the risk of unintended cross-organization access.

**Where:** This change applies to Account Manager for B2C Commerce.

#### See Also

- [_Salesforce Help_: Add an API Client in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_add_api_client_id.htm&language=en_US)
- [_Knowledge Article_: Security Updates for Account Manager API Clients Assigned to Multiple Organizations for B2C Commerce](https://help.salesforce.com/s/articleView?id=005316038&type=1&language=en_US)