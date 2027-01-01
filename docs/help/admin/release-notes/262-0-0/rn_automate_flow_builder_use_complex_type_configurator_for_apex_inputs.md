---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 103951e056fc497e77531bb89d3aeacb647e722b124f99fe5ef24ebbc387894b
title: Set Field Values Directly for Apex-Defined Inputs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_flow_builder_use_complex_type_configurator_for_apex_inputs.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_use_complex_type_configurator_for_apex_inputs.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70477d728af838e449082c0a83660eda58c399a83452f402a281157fee089127
description: Directly set Apex-defined input parameter values in the action property panel, reducing resources and elements in your flows. Each field appears with its own input, eliminating separate variable creation and value assignment.
products:
  - Cross Cloud
release: "262"
---
# Set Field Values Directly for Apex-Defined Inputs

Directly set Apex-defined input parameter values in the action property panel, reducing resources and elements in your flows. Each field appears with its own input, eliminating separate variable creation and value assignment.

**Where:** This change applies to Lightning Experience and Salesforce Classic. It’s available in Essentials, Pro Suite, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**How:** When you’re configuring an action with an Apex-defined input parameter in Flow Builder, Complex Type Configurator is the default input mode. The action element property panel expands the single Apex-defined input parameter to show its individual fields. If the Apex-defined input parameter contains nested Apex-defined types, all fields appear inline with labels showing the full field path.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note

Complex Type Configurator isn’t available for all input parameters, including parameters that support collections or multiple selection.

![Input parameter expanded to show individual fields for an Apex-defined type](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/262_rn_complex_type_configurator_nested_types.png)

Enter a value or select a valid resource for all fields you want to set.