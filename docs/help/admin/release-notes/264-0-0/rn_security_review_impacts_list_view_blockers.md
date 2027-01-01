---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a64b16c59b055856529f04efddfc3e40b8e7c77c754ff79f55c12abbc159707c
title: Review Impacts of List View Blockers in the Analyzer Tool
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_review_impacts_list_view_blockers.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_review_impacts_list_view_blockers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ca19ec82d1bca5e668ab9e89ddd88cc00de0d0b3517907a61a271716decdf27
description: You can now use the Analyzer tool to view list view configurations that impact field encryption.
products:
  - Cross Cloud
release: "264"
---
# Review Impacts of List View Blockers in the Analyzer Tool

You can now use the Analyzer tool to view list view configurations that impact field encryption.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with the Salesforce Shield or Shield Platform Encryption add-on license.

**How:** In the Shield app, click the Platform Encryption tab, and then click Field Level Encryption. 1) When you review the impacts of a field analysis, you can view configuration issues with list views. For example, if a field is used in a list view, you see an entry like this:

![List View Blockers](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/pe-list-view-blockers.png)