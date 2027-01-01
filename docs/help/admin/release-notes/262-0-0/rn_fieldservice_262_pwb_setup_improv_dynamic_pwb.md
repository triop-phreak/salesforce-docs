---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47ac3cda9894bef9768da366ecbab2038227556c4f53d7acd1acd1efaa009a7d
title: Customize Pre-Work Briefs with Greater Flexibility and Speed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_fieldservice_262_pwb_setup_improv_dynamic_pwb.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_262_pwb_setup_improv_dynamic_pwb.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6a38039d993d95e3079c948322899df27a230130d30c5f4f36512a7034a77c0
description: Tailor your pre-work briefs to include specific data from objects like Case Comments or Work Types without writing custom Apex code. New configuration options simplify your setup, allowing you to deploy relevant job context to your mobile workers faster by reducing the need for complex custom logic. Automatic change detection also updates the pre-work briefs only when data changes, maintaining high system performance while keeping information accurate.
products:
  - Cross Cloud
release: "262"
---
# Customize Pre-Work Briefs with Greater Flexibility and Speed

Tailor your pre-work briefs to include specific data from objects like Case Comments or Work Types without writing custom Apex code. New configuration options simplify your setup, allowing you to deploy relevant job context to your mobile workers faster by reducing the need for complex custom logic. Automatic change detection also updates the pre-work briefs only when data changes, maintaining high system performance while keeping information accurate.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions and in the Field Service mobile app for Android and iOS.

**How:** Use a simplified mechanism to include additional data objects within the Pre-work Brief Flow or use a prompt-only configuration. Use the new permission testing tool to verify that your mobile workers have access to the fields referenced in the prompt before deploying.

Field Service mobile app automatically manages content regeneration based on detected data changes, so no manual user action is required.

#### See Also

- [_Salesforce Help_: Set Up Pre-Work Brief for Field Service Mobile Workers](https://help.salesforce.com/s/articleView?id=service.mfs_einstein_pre_work_brief.htm&language=en_US)