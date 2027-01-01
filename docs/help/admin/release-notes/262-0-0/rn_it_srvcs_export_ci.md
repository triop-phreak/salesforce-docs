---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a7b35e38ee1abf7d31302ff3c2d0ee2e180162ac44434c11d7c042427d9218c
title: Export Filtered Configuration Items from List Views for External Analysis
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_it_srvcs_export_ci.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_srvcs_export_ci.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0bb3c4ea0b7f52798a67f0fd5aa060412af6585084dcef8d95092b7df35c9ae8
description: Filter, search, and export configuration items (CIs) directly from list views to streamline analysis and reporting. Use advanced filtering options and searchable attributes to quickly narrow results. Export filtered CIs as a CSV file for external analysis or sharing to support operational decisions and improve visibility into your CMDB data.
products:
  - Cross Cloud
release: "262"
---
# Export Filtered Configuration Items from List Views for External Analysis

Filter, search, and export configuration items (CIs) directly from list views to streamline analysis and reporting. Use advanced filtering options and searchable attributes to quickly narrow results. Export filtered CIs as a CSV file for external analysis or sharing to support operational decisions and improve visibility into your CMDB data.

**Where:** This change applies to Lightning Experience in Unlimited, Enterprise, and Performance Editions with Agentforce IT Service where Salesforce CMDB & Service Graph is enabled.

**Who:** Users with access to configuration items can filter and export data from list views.

**Why:** CMDB often contain large volumes of data. Advanced filtering and export capabilities help teams quickly isolate relevant records and perform analysis without manual effort.

**How:** From the Salesforce CMDB & Service Graph app, go to **All Configuration Items**. Apply filters and search criteria to refine results. Use the **Export CI** option to export the filtered configuration items as a CSV file. You can then download the exported file from the **Export History** tab in **CI Imports and Exports** under CMDB in Administration, if the status is complete.

![Export CI option in All Configuration Items](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_it_srvcs_cmdb_exportci.png)