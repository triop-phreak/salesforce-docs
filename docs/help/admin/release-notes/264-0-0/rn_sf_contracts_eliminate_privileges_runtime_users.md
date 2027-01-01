---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ddc8467bdf3ea0d992fdb54e2e4b770900b3b0fa43242eeb18b6287e1b93134
title: Protect Sensitive Setup Data by Removing Elevated Permissions from Runtime Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sf_contracts_eliminate_privileges_runtime_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_contracts_eliminate_privileges_runtime_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd80209b8f79ac5d156835cca4fde4cf97276a6247ca3e8ac709f68079a0ec00
description: Your runtime users can now perform contract lifecycle operations without the View Setup and Configuration permission. Previously, they needed this elevated permission to access org-level setup data for contract lifecycle tasks, such as creating and editing documents in the Microsoft 365 Word add-in, creating contracts from quotes, and managing electronic signatures. The user experience remains unchanged while sensitive setup configuration data stays protected.
products:
  - Cross Cloud
release: "264"
---
# Protect Sensitive Setup Data by Removing Elevated Permissions from Runtime Users

Your runtime users can now perform contract lifecycle operations without the View Setup and Configuration permission. Previously, they needed this elevated permission to access org-level setup data for contract lifecycle tasks, such as creating and editing documents in the Microsoft 365 Word add-in, creating contracts from quotes, and managing electronic signatures. The user experience remains unchanged while sensitive setup configuration data stays protected.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions of Agentforce Revenue Cloud, formerly Revenue Cloud, with the Revenue Cloud Advanced license or with the Salesforce Contracts license.