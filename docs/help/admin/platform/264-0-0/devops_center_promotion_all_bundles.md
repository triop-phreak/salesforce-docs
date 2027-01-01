---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffafa126d0f0e80f2f36a52cfcad85b2f257acf2f1cde374ad8f1f685fee6c1e
title: Promote All Work Item Bundles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_promotion_all_bundles.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_promotion_all_bundles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df5932a72930a95a4725bf495094eaa9fd6418e354a1085030f0798908372a1c
description: When you promote work item bundles, all unpromoted versioned bundles are promoted together to the next stage. The unpromoted work item bundles and corresponding work items are listed in this stage.
products:
  - Salesforce Platform
release: "264"
---
# Promote All Work Item Bundles

When you promote work item bundles, all unpromoted versioned bundles are promoted together to the next stage. The unpromoted work item bundles and corresponding work items are listed in this stage.

1. In the Pipeline view, in a versioned stage, click **Promote Work Item Bundle(s)**.
    
    ![Promote multiple bundles together from staging to production.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/pipeline-promote-bundles.png)
2. If you haven’t logged in to the environment for the next pipeline stage from within DevOps Center, complete the login process, then click **Promote Work Item Bundle(s)**.
3. Select **Promote Now**, the changes to promote, and which Apex tests to run.
    
    To perform a validate-only deployment, see [Run a Validate-Only Deployment](https://help.salesforce.com/s/articleView?id=platform.devops_center_deployment_validate_only.htm&release=264.0.0&type=5 "To ensure a successful deployment ahead of time, create a validate-only deployment. You can create a validation for only the bundling stage and versioned stages. You can run a validate-only deployment within DevOps Center or using Salesforce CLI.").
    
    ![Promotion Options dialog with Promote Now selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/promotion-options-promote-now.png)
4. Click **Promote**.
    
    Each versioned work item bundle is merged and deployed to the environment associated with the next stage. Only the latest work item bundle version is displayed, but all earlier work item bundles are also present in the stage.

#### See Also

- [Promotion Options](https://help.salesforce.com/s/articleView?id=platform.devops_center_promotion_options.htm&release=264.0.0&type=5 "The available promotion options depend on if you’re promoting individual work items, work item bundles, or performing a validate-only deployment.")