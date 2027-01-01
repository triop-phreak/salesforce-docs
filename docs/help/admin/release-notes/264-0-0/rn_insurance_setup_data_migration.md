---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f09e0fc5593dd2449a1eb0e2a615410580053723233affc9474bf8dda27eb7bd
title: Migrate More Insurance Setup Data Between Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_insurance_setup_data_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_setup_data_migration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4002dfca0594215b099f0c5988fd9cb37c87a059789bb1ace46bc16cce1f9e08
description: Replicate clauses, underwriting rules, surcharges, group benefits products, and constraint modeling language (CML) rules between orgs with additional built-in dataset definitions for the sf data setup transfer command. Previously, only the insurance product model had a built-in dataset definition, requiring you to author custom definitions for other insurance setup data.
products:
  - Cross Cloud
release: "264"
---
# Migrate More Insurance Setup Data Between Orgs

Replicate clauses, underwriting rules, surcharges, group benefits products, and constraint modeling language (CML) rules between orgs with additional built-in dataset definitions for the `sf data setup transfer` command. Previously, only the insurance product model had a built-in dataset definition, requiring you to author custom definitions for other insurance setup data.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Digital Insurance.

**How:** Install or update the plugin-data-setup-transfer Salesforce CLI plugin, authenticate to your source and target orgs, and run the `sf data setup transfer` command with one of the built-in dataset definitions.