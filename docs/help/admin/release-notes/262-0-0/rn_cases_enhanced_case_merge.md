---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 874abc3ebf63964f5881ca1975b04d76dd2f0fbadd8b345aeb62a301510578d5
title: Manage Duplicate Cases Proactively with Enhanced Case Merge (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cases_enhanced_case_merge.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cases_enhanced_case_merge.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9ef17548f46f5449ee572b46ff74a77d57a5bc778797eeac559f16d105917e1
description: Help your reps maintain a clean database and increase productivity by identifying and consolidating duplicate cases. Create custom matching rules that will help you surface potential cases for case merge proactively on case load. Add the Duplicate Cases lightning web component to the case page so your reps can also see and act on real-time suggestions directly from the case page
products:
  - Cross Cloud
release: "262"
---
# Manage Duplicate Cases Proactively with Enhanced Case Merge (Beta)

Help your reps maintain a clean database and increase productivity by identifying and consolidating duplicate cases. Create custom matching rules that will help you surface potential cases for case merge proactively on case load. Add the Duplicate Cases lightning web component to the case page so your reps can also see and act on real-time suggestions directly from the case page

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Enhanced Case Merge is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer’s sole discretion.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**Why:** Manual duplicate management often requires reps to sift through massive lists of open cases, which leads to human error and fragmented customer histories. Your reps can merge cases from the case page to move from reactive cleanup to proactive prevention.

**How:** Contact Salesforce to enable the feature. In setup, search for Case Merge and Select **Case Merge**. In the Case Merge window select the **Merge Cases with Enhanced Case Merge** checkbox. You can create and manage custom matching rules for the Case object, using a combination of standard and custom fields. To show suggestions to your agents, add the **Duplicate Cases** lightning web component to the Case record page. This update also allows you to set specific conditions for when a merge rule executes.

![The Merge Cases with Enhanced Case Merge checkbox on the Case Merge Setup page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_cases_enhanced_case_merge_checkbox.png)