---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77557af0ed81a819806b541d32d036cf28245577933d2517fd936409a43e7a0c
title: Understand App Creation from Templates with Visual Representations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tua_app_template_visualizer.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_app_template_visualizer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dca1f5cfd63b16f78b830b0a856c0050fdc604eb6f4e0b53a1eeacf6fbbd06c4
description: See how your Tableau Next app templates process assets as apps are created and updated, so you can build templates faster and troubleshoot installation failures. Templates use JSON chain files to create and update app assets in the correct order, and JSON rule files to define how an app is created. The template builder turns chain and rule files into readable visualizations of tasks, transformations, and dependencies.
products:
  - Cross Cloud
release: "264"
---
# Understand App Creation from Templates with Visual Representations

See how your Tableau Next app templates process assets as apps are created and updated, so you can build templates faster and troubleshoot installation failures. Templates use JSON chain files to create and update app assets in the correct order, and JSON rule files to define how an app is created. The template builder turns chain and rule files into readable visualizations of tasks, transformations, and dependencies.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**How:** From the Templates page in Tableau Next, select an app template to open it, and select **Chains** or **Rules**.

On the Chains page, view chains as a graphical task list or as raw JSON.

![Chain visualization showing tasks and dependencies in the template builder.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_tua_templates_view_chains.png)

On the Rules page, organize rules by asset or file and review macros and constants.

![Rules visualization showing rule actions and conditions in the template builder.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_tua_templates_view_rules.png)

These pages are read-only. To modify a chain or rule, download the template, edit its JSON files, and upload the updated template.

#### See Also

- [Salesforce Help: Template Chains and Rules in Template Builder](https://help.salesforce.com/s/articleView?id=analytics.tua_build_app_template_visualizer.htm&language=en_US)