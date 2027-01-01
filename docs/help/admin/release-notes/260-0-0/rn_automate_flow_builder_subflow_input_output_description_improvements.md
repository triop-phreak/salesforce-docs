---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 323b33e505c7c4c491e16bc545b3f59cb034a5ac4e9d89bbb575e7df0b8eef74
title: View Subflow Input and Output Variable Descriptions More Easily
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_flow_builder_subflow_input_output_description_improvements.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_subflow_input_output_description_improvements.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a305ed279334f988314b78e8e2c6711d58d0aa14873a4b571d1a00d2944daa3
description: The infobubbles for subflow output variables now show the custom description set by the admin or developer. If no custom description is defined, improved default text guides you to assign a resource. Additionally, view descriptions for a subflow’s input resources in an infobubble even if the resource isn’t included. Previously, you had to enable the input resource to know whether you needed it.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# View Subflow Input and Output Variable Descriptions More Easily

The infobubbles for subflow output variables now show the custom description set by the admin or developer. If no custom description is defined, improved default text guides you to assign a resource. Additionally, view descriptions for a subflow’s input resources in an infobubble even if the resource isn’t included. Previously, you had to enable the input resource to know whether you needed it.

**Where:** This change applies to Lightning Experience, Salesforce Classic in Essentials, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**How:** In Flow Builder, hover over the infobubble next to a subflow input resource to view its description without enabling it.

![Subflow element configuration page with infobubble of an input parameter highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/automate/rn_automate_flow_builder_subflow_input_field_infobubble.png)

For subflow outputs, hover over the infobubble in the View Output Resources list to see the variable’s name, label, type, and description.

![Subflow element configuration page with description of an output parameter highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/automate/rn_automate_flow_builder_subflow_output_field_description.png)

When you select Manually assign variables (advanced), the infobubble next to each output value shows the custom description, replacing the previous generic message.

![Subflow element configuration page with infobubble of an output parameter highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/automate/rn_automate_flow_builder_subflow_output_field_infobubble.png)