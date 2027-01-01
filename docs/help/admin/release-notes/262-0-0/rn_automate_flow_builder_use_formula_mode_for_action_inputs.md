---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ecdbd8a859d1cb2e162eed0956e1f221a92cc073fe5d87257e7fb7e2aba14a1
title: Use Formula Mode for Action Inputs Without Creating Resources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_flow_builder_use_formula_mode_for_action_inputs.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_use_formula_mode_for_action_inputs.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e72e73a431b306680e6979c56cdc6d76b13bfda2e2d98312edf42e7b336bb09d
description: Skip creating formula resources for action element input parameters. When configuring action input parameters in the Action element property panel, you can now select Formula mode to create formulas. This change reduces clutter in your flows. View formula previews in the action element property panel and edit them at any time, making your configurations easier to read and maintain.
products:
  - Cross Cloud
release: "262"
---
# Use Formula Mode for Action Inputs Without Creating Resources

Skip creating formula resources for action element input parameters. When configuring action input parameters in the Action element property panel, you can now select Formula mode to create formulas. This change reduces clutter in your flows. View formula previews in the action element property panel and edit them at any time, making your configurations easier to read and maintain.

**Where:** This change applies to Lightning Experience and Salesforce Classic. It’s available in Essentials, Pro Suite, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**How:** To use Formula mode for an action input, select **Formula** in the mode picklist.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note

Formula mode isn’t available for all input parameters, including parameters that support collections, multiple selection, or sObjects.

![Mode picklist dropdown with Formula selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/262_rn_mode_picker_formula.png)

Click **Add Formula**.

![Formula Builder in the Formula panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/262_rn_formula_panel.png)

Create your formula and check the syntax.