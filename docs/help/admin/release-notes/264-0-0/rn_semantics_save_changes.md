---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0fba79d8aae111e2e2d7deb904bee10e35ba3198ab375541c74d2e170fa3201
title: Save Changes to Semantic Models When You’re Ready
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_semantics_save_changes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_semantics_save_changes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a4f9d1307213f4e97947b1c330c1b22cf5bdcfcc50fbb73adc5f92d30700871
description: Now you can decide when and how to save your edits to semantic models. Semantic Model Builder stores your edits separate from the live model until you save them. Dashboards, visualizations, and agents in your production org continue using the last saved version while you work, so you can experiment, fix a relationship, or build a metric without changing a live dashboard during the edit. Previously, edits updated the live model immediately, and an in-progress change affected connected dashboards.
products:
  - Cross Cloud
release: "264"
---
# Save Changes to Semantic Models When You’re Ready

Now you can decide when and how to save your edits to semantic models. Semantic Model Builder stores your edits separate from the live model until you save them. Dashboards, visualizations, and agents in your production org continue using the last saved version while you work, so you can experiment, fix a relationship, or build a metric without changing a live dashboard during the edit. Previously, edits updated the live model immediately, and an in-progress change affected connected dashboards.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Data 360 and Tableau Next.

**How:** When you edit a model, Semantic Model Builder shows unsaved changes and makes **Save** available. Select **Save** on the toolbar to apply those changes. After you save, Semantic Model Builder shows a confirmation message and disables **Save** until you make another change.

Click **Unsaved Changes** to open the **Review Changes** panel. The panel lists each unsaved change, including changes from an agent.

You can extend the model you're currently editing to create a new semantic model based on it. If the model has unsaved changes, select **Save and Extend** to save those changes and then extend the model, or choose **Discard and Extend** to discard the unsaved changes and extend the last saved version.

If a model has unsaved changes, you can either clone a model with those changes or clone the last saved model.

#### See Also

- [_Salesforce Help_: Unsaved Changes in Semantic Model Builder](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_unsaved_changes.htm&language=en_US)