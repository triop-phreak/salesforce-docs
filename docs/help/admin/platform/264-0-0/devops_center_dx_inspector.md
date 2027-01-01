---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d87e046c9f7cd10aad54e7322b315c841e36b6823a9a6727d61b3bcfeb6c31e
title: DX Inspector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_dx_inspector.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_dx_inspector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b99a557d4320c2bb0a1e8aa7b11e11eb226b6f2dd16ef20ffc27c3c5db5fbdc1
description: Connect your development environment directly to your Lifecycle Center project to manage work items and track changes without leaving your org.
products:
  - Salesforce Platform
release: "264"
---
# DX Inspector

Connect your development environment directly to your Lifecycle Center project to manage work items and track changes without leaving your org.

DX Inspector connects your development environment and your Lifecycle Center project. It’s available by default and appears at the top of any page or builder in your Salesforce sandbox, scratch org, or Developer Edition org.

Instead of switching between multiple browser tabs to manage your DevOps tasks, you can track changes, create work items, commit metadata, and create change requests directly within the org where you're building.

The Change Management tab in DX Inspector provides a comprehensive view of all source-tracked changes in your org. When your development work is complete, you can create a work item and commit your changes directly to the project repository. The real-time sync between Lifecycle Center and DX Inspector makes sure that every commit and status change is immediately reflected in Lifecycle Center.

![DX Inspector available in the user's development environment.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/next_gen_dx_change_management.png)

When ready, start the peer review process by creating a change request (pull request) in DX Inspector. After your team reviews and approves the request in your source control, the work item moves to the Ready to Promote state. Then, your deployment manager can start the promotion process in Lifecycle Center.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note Starting July 1, 2026, Salesforce requires multi-factor authentication (MFA) for users with certain permissions. Users working in development environments and deployment managers promoting to orgs may need to set up MFA according to their organization's security requirements. See [Multi-Factor Authentication for Salesforce Orgs](https://help.salesforce.com/s/articleView?id=xcloud.security_overview_2fa.htm&type=5&language=en_US) and [Prepare Your Org for Salesforce MFA Enforcement](https://admin.salesforce.com/blog/2026/prepare-your-org-for-salesforce-mfa-enforcement).

- **[Reconnect DX Inspector to Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_managed_package_to_next_gen.htm&release=264.0.0&type=5)**  
    If your team recently migrated from DevOps Center (Managed Package) to Lifecycle Center, remove your existing DX Inspector connection and reconnect to Lifecycle Center so that your commits go to the right project.
- **[Add Metadata Manually](https://help.salesforce.com/s/articleView?id=platform.devops_center_add_metadata.htm&release=264.0.0&type=5)**  
    The Change Management tab uses source tracking to automatically track metadata files in your org. However, when you require flexibility to include additional metadata files that source tracking hasn’t pulled automatically, you can add metadata manually.
- **[Data Commit and Deployment](https://help.salesforce.com/s/articleView?id=platform.devops_center_data_deployment.htm&release=264.0.0&type=5)**  
    Maintain data integrity and keep dependencies intact by moving metadata and data together in a single work item. In Lifecycle Center, you can move configuration data between environments using the same commit and deploy flow that you use for metadata.
- **[Commit Changes to Source Repository](https://help.salesforce.com/s/articleView?id=platform.devops_center_commit_changes.htm&release=264.0.0&type=5)**  
    Commit changes to your source repository directly from the Change Management tab. After you make the changes, decide which changes to include for the work item and commit them to the Lifecycle Center project’s source control repository.
- **[Create a Change Request](https://help.salesforce.com/s/articleView?id=platform.devops_center_create_change_request.htm&release=264.0.0&type=5)**  
    Start a peer review of your work item by creating a change request directly from DX Inspector.
- **[Shift-Left Testing for Review Events](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_shift_left_review_events.htm&release=264.0.0&type=5)**  
    Lifecycle Center Testing automatically runs assigned test suites when a developer creates a review in DX Inspector, catching issues early before changes advance through the pipeline.