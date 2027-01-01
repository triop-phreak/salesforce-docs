---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8a4302663708fbe4db13a872c9820690a3ba75524f9a3f4c362ab0428e0df15
title: Accelerate Data Onboarding with Enhanced CI Import
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_it_srvcs_ci_import_enhmnts.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_srvcs_ci_import_enhmnts.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 661177e80c1016761d142975e2a196f33b6bc331fd368c925e0e121d0405dcaf
description: Reduce setup time and improve data accuracy by importing configuration items (CIs) and CI relationships in a single workflow. Include CI relationships and tags directly in import files to create connected and enriched data in one step. Download predefined import templates for configuration item types and configuration item relationships to standardize data formatting and reduce setup effort.
products:
  - Cross Cloud
release: "262"
---
# Accelerate Data Onboarding with Enhanced CI Import

Reduce setup time and improve data accuracy by importing configuration items (CIs) and CI relationships in a single workflow. Include CI relationships and tags directly in import files to create connected and enriched data in one step. Download predefined import templates for configuration item types and configuration item relationships to standardize data formatting and reduce setup effort.

**Where:** This change applies to Lightning Experience in Unlimited, Enterprise, and Performance Editions with Agentforce IT Service where Salesforce CMDB & Service Graph is enabled.

**Who:** To import configuration items, users must have the IT Service Configuration Item Type Manager permission.

**Why:** Import is a primary onboarding method for CMDB. Supporting relationships and tags in a single import reduces manual effort, minimizes rework, and improves data consistency.

**How:** From the Salesforce CMDB & Service Graph app, go to **CI Imports and Exports** under **CMDB** in **Administration**. Download the appropriate import template for configuration item types or relationships. Enter your data in the template and upload the file with configuration items, relationships, and tags. Review the import results and check the import status in the **Import History** tab in **CI Imports and Exports** list view.