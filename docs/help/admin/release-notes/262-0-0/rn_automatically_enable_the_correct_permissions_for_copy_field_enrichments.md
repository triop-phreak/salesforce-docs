---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d7ff8d8e214f3ed566b74195363b61393f4815c041115c47690d70a4ba9bf4c
title: Automatically Enable the Correct Permissions for Copy Field Enrichments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automatically_enable_the_correct_permissions_for_copy_field_enrichments.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automatically_enable_the_correct_permissions_for_copy_field_enrichments.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b538937c8693ede43325dc5f9826d6658dc3d6e5e047b82e1bfeaa7b2fc38d8c
description: Now admin users or users with the Manage Profiles and Permission Sets or Manage Users permissions can automatically give the C2C user the correct permissions needed to activate copy field enrichments on most entities. Previously, you manually assigned copy field enrichments permissions. If the user doesn’t have the correct permissions to auto-enable, or if the entities require org-wide permissions, Salesforce displays the UI to manually assign permissions.
products:
  - Cross Cloud
release: "262"
---
# Automatically Enable the Correct Permissions for Copy Field Enrichments

Now admin users or users with the Manage Profiles and Permission Sets or Manage Users permissions can automatically give the C2C user the correct permissions needed to activate copy field enrichments on most entities. Previously, you manually assigned copy field enrichments permissions. If the user doesn’t have the correct permissions to auto-enable, or if the entities require org-wide permissions, Salesforce displays the UI to manually assign permissions.

**Where:** This change applies to Developer, Enterprise, Performance, and Unlimited editions.

**How:** Activate a copy field enrichment and select a checkbox to apply the correct permissions.