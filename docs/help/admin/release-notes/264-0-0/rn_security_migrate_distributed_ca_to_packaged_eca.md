---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e858c9c740f7bf47ff0ecaad9e6a5011f86d941e2af8163b71554f4bd15ac5d1
title: Migrate Packaged and Distributed Connected Apps to External Client Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_migrate_distributed_ca_to_packaged_eca.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_migrate_distributed_ca_to_packaged_eca.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 608d088c0e9dc2d099cd29651ffbee8e1599f4289c24d44702705524ceaacadd
description: Safeguard your org from certain security risks by migrating your packaged and distributed connected apps to packaged external client apps. Use the connected app migration tool to create a packaged external client app. Migrate connected apps that are packaged in first-generation or second-generation managed packages as well as those distributed to other internal orgs to packaged external client apps. Customer OAuth flows, tokens, and active sessions remain valid through package upgrade, so there's no need to reconfigure or reauthorize for the packaged external client app.
products:
  - Cross Cloud
release: "264"
---
# Migrate Packaged and Distributed Connected Apps to External Client Apps

Safeguard your org from certain security risks by migrating your packaged and distributed connected apps to packaged external client apps. Use the connected app migration tool to create a packaged external client app. Migrate connected apps that are packaged in first-generation or second-generation managed packages as well as those distributed to other internal orgs to packaged external client apps. Customer OAuth flows, tokens, and active sessions remain valid through package upgrade, so there's no need to reconfigure or reauthorize for the packaged external client app.

**Where:** This change applies to Lightning Experience in Group, Essentials, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**How:** From the App Manager in Setup, open the connected app and click **Migrate to External Client App**. The automated process creates a packaged external client app.

#### See Also

- [_Salesforce Help_: Migrate a Distributed Connected App to an External Client App](https://help.salesforce.com/s/articleView?id=xcloud.migrate_connected_app_to_distributed_external_client_app.htm&language=en_US)