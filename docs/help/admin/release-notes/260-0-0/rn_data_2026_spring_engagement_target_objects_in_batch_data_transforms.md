---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41dddb97ac8581f7f0126c0388ee7505ca71e91e87cf8681d3d5be097fcf2b2e
title: Create Engagement Target Objects Directly in Batch Data Transforms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_data_2026_spring_engagement_target_objects_in_batch_data_transforms.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_data_2026_spring_engagement_target_objects_in_batch_data_transforms.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05af5c7cc215a293a085aa17ce468631d202886efe0d13a8e9120c78002a36be
description: Create Engagement data lake objects (DLOs) and data model objects (DMOs) without leaving the batch transform editor. Previously, transforming results to an Engagement target object required exiting the workflow to manually create the object first. Now, you can save time and streamline your workflow by creating the target object directly in the builder.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Create Engagement Target Objects Directly in Batch Data Transforms

Create Engagement data lake objects (DLOs) and data model objects (DMOs) without leaving the batch transform editor. Previously, transforming results to an Engagement target object required exiting the workflow to manually create the object first. Now, you can save time and streamline your workflow by creating the target object directly in the builder.

**Where:** This change applies to all Editions supported by Data 360. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&type=5&language=en_US).

**When:** This feature is available starting in February 2026.

**How:** In the Output node of the Data Transform Builder, select Create New. Then under Object Category, select Engagement. In addition to the primary key, select an Event Time Field to complete the object creation.