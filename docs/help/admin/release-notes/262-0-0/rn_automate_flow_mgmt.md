---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be7485a83a4c26415e66ff80969d18b87db789a275b1a098ebea9204a13154cc
title: Flow Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_flow_mgmt.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_mgmt.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dca508a5ed5045c06dc3b24b54e8ad11fdc465a396148d3a3cfc7a12c14343c9
description: Visually track changes between flow versions with a comparison tool in Flow Builder. Triage issues wit the error rate column in the flows list view.
products:
  - Cross Cloud
release: "262"
---
# Flow Management

Visually track changes between flow versions with a comparison tool in Flow Builder. Triage issues wit the error rate column in the flows list view.

- **[Identify Flow Version Changes at a Glance](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_visual_flow_version_comparison.htm&release=262.0.0&type=5)**  
    Understand the differences between two flow versions with a detailed visual comparison in Flow Builder. Visually identify added, modified, or missing elements on the canvas without manually comparing complex XML files or abstract tables. Track modifications at a granular level, from element changes to configuration adjustments, to improve readability and reduce the risk of deployment errors.
- **[Compare Transform Element Changes in a Flow](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_version_comparison_transform.htm&release=262.0.0&type=5)**  
    Gain more visibility into your automation changes by comparing different versions of Transform elements within Flow Builder. The Flow Version Comparison tool now shows a breakdown of transform mappings, joins, and formulas. Easily identify added, updated, or removed field mappings, and review detailed configuration changes for complex transformations.
- **[Triage Issues Directly from the Flows List View](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_mgmt_element_error_rate.htm&release=262.0.0&type=5)**  
    Monitor flow health with the new Element Error Rate column. This column shows the percentage of flow elements that resulted in errors during the flow’s last occurrence. A green success icon indicates a 0% error rate, while a yellow warning icon represents an error rate from 1% to 100%. Identify and triage actionable problems without opening individual flows.
- **[Flow Record Details Column Names Were Changed](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_list_view_column_names_changed.htm&release=262.0.0&type=5)**  
    We renamed two column headers in the flow record details page in Setup for clarity. Progress Status is now labeled Status, indicating the status of the running flow. The previous Status column is now named Activation Status, indicating whether the flow is active or not.