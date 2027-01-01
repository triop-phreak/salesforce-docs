---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 094f27706f39937527ce907f61e45dffa6f8538ca3882cbc3cc0f37608cb5f6a
title: Promote Individual Work Items as a Work Item Bundle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_promotion_bundle.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_promotion_bundle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e3911fc23af072b125b74495224ba3f9ef276e947f21c81ee71de8f90ec174f
description: During pipeline configuration, your project manager can define a stage as the bundling stage. Instead of selecting individual work items to promote, you promote work items in this stage as a work item bundle. All unpromoted work items in this stage become part of the bundle.
products:
  - Salesforce Platform
release: "264"
---
# Promote Individual Work Items as a Work Item Bundle

During pipeline configuration, your project manager can define a stage as the bundling stage. Instead of selecting individual work items to promote, you promote work items in this stage as a work item bundle. All unpromoted work items in this stage become part of the bundle.

1. In the Pipeline view, in the bundling stage, click **Promote as Work Item Bundle**.
    
    ![Promote work items as a bundle from UAT to Staging.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/pipeline-promote-as-bundle.png)
2. If you haven’t logged in to the environment for the next pipeline stage from within DevOps Center, complete the login process, then click **Promote as Work Item Bundle**.
3. In the Promotion Options dialog, select **Promote Now**, the changes to promote, and which Apex tests to run.
    
    Indicate the **Version** as an alphanumeric string of your choice. To perform a validate-only deployment, see [Run a Validate-Only Deployment](https://help.salesforce.com/s/articleView?id=platform.devops_center_deployment_validate_only.htm&release=264.0.0&type=5 "To ensure a successful deployment ahead of time, create a validate-only deployment. You can create a validation for only the bundling stage and versioned stages. You can run a validate-only deployment within DevOps Center or using Salesforce CLI.").
4. Select which changes to promote and which Apex tests to run.
5. Click **Promote**.
    
    The work item bundle is created with the version you specified, then merged and deployed to the environment associated with the next stage.

#### See Also

- [Promotion Options](https://help.salesforce.com/s/articleView?id=platform.devops_center_promotion_options.htm&release=264.0.0&type=5 "The available promotion options depend on if you’re promoting individual work items, work item bundles, or performing a validate-only deployment.")