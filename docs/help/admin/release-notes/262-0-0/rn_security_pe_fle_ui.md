---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8120b05cf23c4a514d4f826c62c07e4abb4c742398340c3a345564325542b5bc
title: Manage Field-Level Encryption with an Upgraded UI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_security_pe_fle_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_pe_fle_ui.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 108cd3693c840c04379744351201c7b74a1ca02b5cb5d6a5803d84a3e2793e71
description: You can now set up and maintain your Field-Level Encryption (FLE) policy directly from the Shield app. The new UI makes it easier to review encryption blockers, enable or disable encryption for fields, and update encryption schemes. The legacy UIs for managing FLE are still available in Setup and in the Shield Extension managed package.
products:
  - Cross Cloud
release: "262"
---
# Manage Field-Level Encryption with an Upgraded UI

You can now set up and maintain your Field-Level Encryption (FLE) policy directly from the Shield app. The new UI makes it easier to review encryption blockers, enable or disable encryption for fields, and update encryption schemes. The legacy UIs for managing FLE are still available in Setup and in the Shield Extension managed package.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with the Salesforce Shield or Shield Platform Encryption add-on license.

**When:** The Field-Level Encryption page in the Shield app is available starting in July 2026.

**How:** In the Shield app, click the **Platform Encryption** tab, and then click **Field Level Encryption**. 1) Use the Analyze tool to find out which fields are ready to encrypt and if org configurations impact or block encryption.

![Select fields and then analyze them in the Shield app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analyze_fields_shield_app.png)

2) Review the results of your analysis right in the app, and 3) encrypt and update encryption schemes on fields that are ready. 4) Search, filters, and multi-field select options save you time, especially when you have several fields to manage. Cards at the top of the page show a summary of analyses and how much of your data is encrypted.

![Review analysis and encrypt fields in the Shield app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/encrypt_fields_shield_app.png)

The Field-Level Encryption page of the Shield app is available in English only.

#### See Also

- [_Salesforce Help_: Manage Field-Level Encryption from the Shield App](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_fle_from_shield_app.htm&language=en_US)