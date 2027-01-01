---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e0badfcb206b8624fca875ac76c209b21ea8cdd89f8d9f2abdece0d177acac5
title: Best Practices for Deployments with Large Data Volumes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/seeding_o_best_practices_large_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.seeding_o_best_practices_large_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 411597099ce829480bfdd91d20aba0f69c2201419be2f6260bc5341481ae8776
description: When restoring in Salesforce a large number of records, keep these recommendations in mind for smoother deployments and to minimize potential issues.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Best Practices for Deployments with Large Data Volumes

When restoring in Salesforce a large number of records, keep these recommendations in mind for smoother deployments and to minimize potential issues.

To prevent undesired events when restoring records and to improve process time, we recommend temporarily disabling validation rules, workflows, and triggers that are related to the relevant objects. See [Best Practices for Deployments with Large Data Volumes](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_large_data_volumes_bp.pdf).