---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 206a8fd34536de68782079f6a44733ef6500c8f4a2dbdff836c3f4c52eedf3a3
title: Preserve Customizations and Inheritance When Cloning Context Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_ctx_preserve_inheritance.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_ctx_preserve_inheritance.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f40bd3dc0c6572cb104fd046f3ac20e9cb0c9c33613180d0e834fd5d5b33a0f
description: When you clone an extended context definition, you can now maintain its inheritance from the parent standard definition. This enhancement ensures that your cloned definitions, including all custom nodes, attributes, and mappings, remain eligible for upgrades in future releases. Previously, cloning an extended definition broke the link to the standard source, requiring manual rework to apply upgrades.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Preserve Customizations and Inheritance When Cloning Context Definitions

When you clone an extended context definition, you can now maintain its inheritance from the parent standard definition. This enhancement ensures that your cloned definitions, including all custom nodes, attributes, and mappings, remain eligible for upgrades in future releases. Previously, cloning an extended definition broke the link to the standard source, requiring manual rework to apply upgrades.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Unlimited, and Developer editions where Context Service is enabled.

**When:** This feature is available starting in March '26.

**How:** From Setup, in the Quick Find box, find and select **Context Definitions**. For the extended context definition you want to clone, click ![Arrow pointing down](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/ctx_dropdown_icon.png), and then select **Clone**. In the Context Definition clone window, select the **Preserve Inheritance** checkbox. This option is selected by default for extended context definitions. The new clone is created in an inactive state so you can edit it before activating it.