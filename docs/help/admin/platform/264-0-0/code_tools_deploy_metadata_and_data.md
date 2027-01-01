---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22ec22055c2790d3c9fb6fc15d5b17b2816b831795025a796342d9b932046bf2
title: Deploy Metadata and Data from DX Inspector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/code_tools_deploy_metadata_and_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.code_tools_deploy_metadata_and_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: edb209d0c1f39fb612d353f1e6f71ce3001dec75e7ac1bb1684535d863e8bb98
description: Quickly move metadata and configuration data from your current Salesforce org (source org) to a target org in a single orchestration. You can access this feature from the Change Management tab in DX Inspector. This type of direct deployment is ideal for moving small, specific changes without using a full DevOps pipeline.
products:
  - Salesforce Platform
release: "264"
---
# Deploy Metadata and Data from DX Inspector

Quickly move metadata and configuration data from your current Salesforce org (source org) to a target org in a single orchestration. You can access this feature from the Change Management tab in DX Inspector. This type of direct deployment is ideal for moving small, specific changes without using a full DevOps pipeline.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)

Note

Metadata deployment is a beta feature, and data deployment is a developer preview feature.

If you’re looking for an alternative to Change Sets, try this feature. Metadata and data deployment feature deploys metadata first and then the related data. It retrieves selected records from the source org and migrates them to the target org. To maintain data integrity, it migrates records based on their relationships. For example, the feature migrates parent records first to capture their new record IDs, and then it migrates and maps child records to the correct parent records by using these IDs. If external IDs are present, they’re used to upsert records, preventing duplicates and ensuring existing records in the target org are updated with the latest changes.

Interested in learning more about this feature? See [Metadata and Data Deployment from DX Inspector](https://help.salesforce.com/s/articleView?id=platform.metadata_and_data_deployment.htm&language=en_US).

#### See Also

- [Metadata and Data Deployment from DX Inspector](https://help.salesforce.com/s/articleView?id=platform.metadata_and_data_deployment.htm&language=en_US)