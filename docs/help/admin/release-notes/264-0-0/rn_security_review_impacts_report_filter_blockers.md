---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1cdacc18ca41fa9ef42cda3c9df19087e3f668934369aaf411bd8e2a45201805
title: Review Impacts of Report Filter Blockers in the Analyzer Tool
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_review_impacts_report_filter_blockers.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_review_impacts_report_filter_blockers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5cb8ddc5eb976de8c60756d8d284a91f44f71e374d7b3f02fcf55e9b00ebc212
description: You can now use the Analyzer tool to view report filter configurations that impact field encryption.
products:
  - Cross Cloud
release: "264"
---
# Review Impacts of Report Filter Blockers in the Analyzer Tool

You can now use the Analyzer tool to view report filter configurations that impact field encryption.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with the Salesforce Shield or Shield Platform Encryption add-on license.

**How:** In the Shield app, click the Platform Encryption tab, and then click Field Level Encryption. 1) When you review the impacts of a field analysis, you can view configuration issues with report filters. For example, if a field is used in a report filter, you see an entry like this:

![Report Filter Blockers](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/pe-report-filter-blockers.png)