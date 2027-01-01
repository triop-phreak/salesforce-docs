---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8931310e4a0167938ab44c658f61fcb11b9dab9687151496f0a250311c183a59
title: Metadata and Data Deployment from DX Inspector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/metadata_and_data_deployment.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.metadata_and_data_deployment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5952f7c8348f6a8f74b37b8638424998c976661d908f3b96a015089e381c1d52
description: Quickly move metadata and configuration data from your current Salesforce org to a target org in a single orchestration. This type of direct deployment from DX Inspector is ideal for moving small, specific changes without using a full DevOps pipeline.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Metadata and Data Deployment from DX Inspector

Quickly move metadata and configuration data from your current Salesforce org to a target org in a single orchestration. This type of direct deployment from DX Inspector is ideal for moving small, specific changes without using a full DevOps pipeline.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

This feature deploys metadata first and then the related data. It retrieves selected records from the source org and migrates them to the target org. To maintain data integrity, it migrates records based on their relationships. For example, the feature migrates parent records first to capture their new record IDs, and then it migrates and maps child records to the correct parent records by using these IDs. If external IDs are present, they’re used to upsert records, preventing duplicates and ensuring existing records in the target org are updated with the latest changes.

## Use Cases

- Move configuration data, such as objects containing product catalogs and business rules, between environments.
- Deploy a new feature from a development sandbox to your production org after development and testing are complete.
- Develop and test changes in a scratch org, and then move them to a sandbox for further integration. Seed the sandbox with specific data for validation.
- Move metadata and data between developer sandboxes to integrate changes from different team members. This action is useful for moving a combined feature set to a shared sandbox for User Acceptance Testing (UAT).
- Deploy the final set of customizations to a staging or preproduction environment and populate it with realistic data that mirrors production for final testing.
- Set up new environments, refresh sandboxes with production data, or move configuration records.

- **[Plan and Prepare for Deployment](https://help.salesforce.com/s/articleView?id=platform.plan_for_deployment.htm&release=264.0.0&type=5)**  
    A successful deployment starts with a solid plan. To avoid conflicts or missing dependent metadata and configuration data during deployments, review these prerequisites, best practices, and limitations.
- **[Working with Metadata and Data Dependencies](https://help.salesforce.com/s/articleView?id=platform.dx_inspector_metadata_data_dependencies.htm&release=264.0.0&type=5)**  
    Identify, map, and visualize the relationships between metadata components and data records in your org. You can view dependencies early to select all required metadata and data before deployment, which prevents deployment failures.
- **[Run a Validate-Only Deployment](https://help.salesforce.com/s/articleView?id=platform.run_validate_only_deployment.htm&release=264.0.0&type=5)**  
    Validate-only deployment checks metadata changes against a target org before you deploy them. After a successful validation, you have 10 days to deploy the changes without revalidating.
- **[Deploy Metadata and Data to a Target Org](https://help.salesforce.com/s/articleView?id=platform.deploy_metadata_and_data_to_target_org.htm&release=264.0.0&type=5)**  
    Move your metadata changes and configuration data from your current org to a target org.
- **[Monitor and Verify Deployments](https://help.salesforce.com/s/articleView?id=platform.monitor_and_verify_deployments.htm&release=264.0.0&type=5)**  
    After the deployment process completes, monitor its status and verify the results
- **[Review and Redeploy Metadata and Data](https://help.salesforce.com/s/articleView?id=platform.review_and_redeploy_metadata_and_data.htm&release=264.0.0&type=5)**  
    Review a previous metadata deployment, update the metadata selection, and redeploy it to a target org. DX Inspector keeps the original metadata selected, so you can use Review and Redeploy without selecting all the metadata again.
- **[Troubleshoot Deployment Failures](https://help.salesforce.com/s/articleView?id=platform.troubleshoot_deployment_failures.htm&release=264.0.0&type=5)**  
    Review these common issues and learn how to fix them. If you need help, contact your Salesforce admin.

#### See Also

- [_Salesforce Help_: Deploy Your Changes](https://help.salesforce.com/s/articleView?id=platform.deploy_overview.htm&language=en_US)
- [Working with Metadata and Data Dependencies](https://help.salesforce.com/s/articleView?id=platform.dx_inspector_metadata_data_dependencies.htm&release=264.0.0&type=5 "Identify, map, and visualize the relationships between metadata components and data records in your org. You can view dependencies early to select all required metadata and data before deployment, which prevents deployment failures.")