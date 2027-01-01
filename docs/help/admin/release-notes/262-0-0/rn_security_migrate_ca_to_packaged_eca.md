---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cda1bde11de99a55931c89b61cae6fe99fce26c97b331b8983843523aec7284
title: Migrate Packaged and Distributed Connected Apps to External Client Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_security_migrate_ca_to_packaged_eca.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_migrate_ca_to_packaged_eca.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afa9a2921679dbd0b7d58c959156192eb4c93dca73db41d19c66cea60d7f8de8
description: Safeguard your org from security risks by migrating your packaged and distributed connected apps to packaged external client apps. Use the connected app migration tool to create a packaged external client app. Migrate connected apps that are packaged in first-generation or second-generation managed packages as well as those distributed to other internal orgs to packaged external client apps. Customer OAuth flows, tokens, and active sessions remain valid through package upgrade, so there's no need to reconfigure or reauthorize for the packaged external client app.
products:
  - Cross Cloud
release: "262"
---
# Migrate Packaged and Distributed Connected Apps to External Client Apps

Safeguard your org from security risks by migrating your packaged and distributed connected apps to packaged external client apps. Use the connected app migration tool to create a packaged external client app. Migrate connected apps that are packaged in first-generation or second-generation managed packages as well as those distributed to other internal orgs to packaged external client apps. Customer OAuth flows, tokens, and active sessions remain valid through package upgrade, so there's no need to reconfigure or reauthorize for the packaged external client app.

**Where:** This change applies to Lightning Experience in Group, Essentials, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**How:** From the App Manager in Setup, open the connected app and click **Migrate to External Client App**. The automated process creates a packaged external client app.