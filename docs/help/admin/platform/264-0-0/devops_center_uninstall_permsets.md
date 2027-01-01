---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a3d24f585f9a7334f73994a1cffc670eaeaae4f0a0c68a77d9111e62becd7e7
title: Remove Permission Set Assignments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_uninstall_permsets.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_uninstall_permsets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccf0fac7932023d200decf03319ec54ac7d67105865601ea301bd7bc906c68ad
description: Before you uninstall the DevOps Center package, remove permission set assignments, then delete DevOps Center permissions sets.
products:
  - Salesforce Platform
release: "264"
---
# Remove Permission Set Assignments

Before you uninstall the DevOps Center package, remove permission set assignments, then delete DevOps Center permissions sets.

First, remove the DevOps Center permission set assignments from all DevOps Center users.

- DevOps Center
- DevOps Center Manager
- DevOps Center Release Manager
- sf\_devops\_InitializeEnvironments
- sf\_devops\_NamedCredentials

Next, delete the DevOps Center permission sets.

1. From Setup, enter Permission Sets in the Quick Find box, then select **Permission Sets**.
2. Delete these two permission sets: `sf_devops_InitializeEnvironments` and `sf_devops_NamedCredentials`.