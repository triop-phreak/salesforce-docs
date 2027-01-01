---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97fe8312082b839b3d9dd2b7b5c45f78badd8bc5ed21daeededae942623fc544
title: Merge Copy Field Enrichments from Sandbox to Production
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_data_merge_copy_field_enrichments_from_sandbox_to_production.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_data_merge_copy_field_enrichments_from_sandbox_to_production.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ffc58e3bde66d9fbc98b45de43c3d7a0ebd13ba763201f14a1c9e61abdd3801
description: Streamline the development lifecycle by using the Data Kit and Change Set framework to merge copy field enrichments from a development sandbox into a production environment. This capability reduces the risk associated with manual configuration and ensures consistency across environments.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Merge Copy Field Enrichments from Sandbox to Production

Streamline the development lifecycle by using the Data Kit and Change Set framework to merge copy field enrichments from a development sandbox into a production environment. This capability reduces the risk associated with manual configuration and ensures consistency across environments.

The merge-back process comprises all necessary dependent metadata. The migration includes Data 360 metadata such as source data model objects, calculated insight objects, and required identity resolution configurations. It also includes CRM metadata, such as referenced custom fields and custom objects, on the target CRM record.

**Where:** This change applies to Data 360 in the Developer, Enterprise, Performance, and Unlimited editions.

**How:** When a copy field enrichment is migrated by using the Data Kit and Change Set, it’s deployed to the production environment in an inactive (draft) state. To activate the copy field enrichment, go to Data Cloud Setup and manually activate it.