---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04ecda5b57e1172e4ea6a19d8da6386d1fcdf3a4a1599ed18c9792c932c68342
title: Edit Model Files Locally
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_edit_model_files_locally.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_edit_model_files_locally.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cc5d06fd8ec67dc4365fbf4b89d19d17a0e0ba6aba0ea5d38f146baa1429bfc
description: After retrieving a model, edit the JSON files using VS Code's built-in JSON editing features, including IntelliSense, formatting, and syntax highlighting.
products:
  - Data 360
release: "264"
---
# Edit Model Files Locally

After retrieving a model, edit the JSON files using VS Code's built-in JSON editing features, including IntelliSense, formatting, and syntax highlighting.

You can edit the following parameters:

- **Data objects** (`dataObjects.json`): Add or modify dimensions and measurements
- **Relationships** (`relationships.json`): Define joins between objects with cardinality and join fields
- **Calculated fields** (`calculatedDimensions.json`, `calculatedMeasurements.json`): Create computed fields with expressions
- **Logical views** (`logicalViews.json`): Create virtual tables from HardJoin or Union operations
- **Metrics** (`metrics.json`): Define business metrics
- **Hierarchies** (`dimensionHierarchies.json`): Configure drill-down hierarchies