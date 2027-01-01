---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba722de0c018d730af15df71aaf40004699b70216a82896e1d37b406ee56136e
title: Use Transform Mode for Action Inputs Without Adding Transform Elements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_flow_builder_use_transform_mode_for_action_inputs.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_use_transform_mode_for_action_inputs.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f476a73bc85c4edbfdaa2064400259ccf90b0f455ff5589dbaaef69b4639105
description: Define and edit your data transformations directly within the Action property panel, simplifying complex data-mapping tasks. When configuring an action element’s input parameters, select Transform mode to define data transformations without adding transform elements to your flow. Transform mode helps keep your flows cleaner by reducing the number of elements required for data manipulation.
products:
  - Cross Cloud
release: "262"
---
# Use Transform Mode for Action Inputs Without Adding Transform Elements

Define and edit your data transformations directly within the Action property panel, simplifying complex data-mapping tasks. When configuring an action element’s input parameters, select Transform mode to define data transformations without adding transform elements to your flow. Transform mode helps keep your flows cleaner by reducing the number of elements required for data manipulation.

**Where:** This change applies to Lightning Experience and Salesforce Classic. It’s available in Essentials, Pro Suite, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**How:** To use Transform mode for an action input, select **Transform** in the mode picklist.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note

Transform mode isn’t available for all input parameters, including parameters that support collections or multiple selection.

![Picklist that shows selected Transform option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/262_rn_mode_picker_transform.png)

Click **Transform Data Mapping**.

![The Transform Mapping panel for a target Apex-defined type](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/262_rn_transform_panel_start.png)

Select a source and define your field mappings.

![Transform mode panel with source record variable fields mapped to target Apex-defined type fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/262_rn_transform_panel.png)

Close the Transform Mapping panel.

After you complete the transformation, the input parameter in the Action property panel updates to reflect the configured mapping. You can click this field at any time to view or edit your transformation settings.

![Input parameter in property panel after transform mapping](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/262_rn_transformed_input_parameter.png)