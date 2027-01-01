---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 708dc4e5daaf82fa3c9634c97b7c0b336d7eb4460354256d2bfd99555369fd0e
title: Reduce Record Page Clutter by Removing Unneeded Assessment Tabs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_reduce_record_page_clutter_with_relevant_assessment_tabs.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_reduce_record_page_clutter_with_relevant_assessment_tabs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7285558038d288e36e1cd4f909a7f70a41337007d3d7261c0c798c91bc8720d6
description: Choose which assessment tabs appear on account, case, contact, and clinical service request record pages. For example, show only the Assessments and Assessment Finder tabs on account pages and hide the To-Do Assessments tab. You can also rename tabs so that they match the terms your care team already uses. Each record page keeps its own tab configuration, and the visible tabs shift into place without leaving empty space. Previously, the Assessment component always showed all three tabs. The Assessments Library tab is now called Assessment Finder, and the Suggested Assessments tab is now called To-Do Assessments.
products:
  - Cross Cloud
release: "264"
---
# Reduce Record Page Clutter by Removing Unneeded Assessment Tabs

Choose which assessment tabs appear on account, case, contact, and clinical service request record pages. For example, show only the Assessments and Assessment Finder tabs on account pages and hide the To-Do Assessments tab. You can also rename tabs so that they match the terms your care team already uses. Each record page keeps its own tab configuration, and the visible tabs shift into place without leaving empty space. Previously, the Assessment component always showed all three tabs. The Assessments Library tab is now called Assessment Finder, and the Suggested Assessments tab is now called To-Do Assessments.

**Where:** This change applies to Lightning Experience in Developer, Enterprise, and Unlimited editions with Discovery Framework.

**When:** This change is available starting November 30, 2026.

**Who:** To configure assessment tabs, users need the Industries Assessment permission set.

**How:** In Lightning App Builder, open a record page, select the Assessment component, and choose the tabs to show or hide. Record pages that you don’t customize still show all three tabs.