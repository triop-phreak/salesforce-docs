---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f4a8621ca6189410f858cfb51e8c0f8b4059f9d84b99347c958305ca40e3f76
title: Validate Logic and Debug Data 360 Runtime Definitions Faster with Data Preview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_dpe_data_preview.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_dpe_data_preview.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a1c76461f72921c3d8662630f2b34c9ca2a4ce19503db9d5eac646df97abacf
description: Validate definitions during the design phase by previewing node-level data transformations. Confirm that configurations meet business needs and identify logic errors early. Data preview is available for Data 360 and CRM Analytics definitions. Debug configurations in a controlled environment before saving or running definitions.
products:
  - Cross Cloud
release: "262"
---
# Validate Logic and Debug Data 360 Runtime Definitions Faster with Data Preview

Validate definitions during the design phase by previewing node-level data transformations. Confirm that configurations meet business needs and identify logic errors early. Data preview is available for Data 360 and CRM Analytics definitions. Debug configurations in a controlled environment before saving or running definitions.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Unlimited, and Developer editions where Data Processing Engine is available.

**How:** In the Data Processing Engine builder, click **Generate Data Preview** and configure settings to view node output records. Use input variables to simulate runtime conditions and apply filters to isolate specific data. To verify transformation, inspect node output records and trace data flow across nodes.