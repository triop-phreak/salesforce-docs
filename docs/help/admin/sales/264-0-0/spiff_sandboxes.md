---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb99c58adbb03ad62ea6321c6d7b998c71dad075db2e186890206cb4156f3f56
title: Sandboxes and Change Sets in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_sandboxes.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_sandboxes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: facb813d33593a3e9807755259f69100a19b820cb284295e9859e8baa8ad00f8
description: A Salesforce Spiff sandbox provides a trusted, low-risk environment that’s independent from your production environment. You can update commission logic, custom report metadata, and statement configuration, and you can test new features without affecting your production environment. After validation, use a change set to deploy the updates to a parent or production environment.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Sandboxes and Change Sets in Salesforce Spiff

A Salesforce Spiff sandbox provides a trusted, low-risk environment that’s independent from your production environment. You can update commission logic, custom report metadata, and statement configuration, and you can test new features without affecting your production environment. After validation, use a change set to deploy the updates to a parent or production environment.

- **[Create a Sandbox in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_create_sandboxes.htm&release=264.0.0&type=5)**  
    Create a sandbox to test new features without affecting your production environment. The sandbox replicates the parent environment’s features, custom roles, underlying rules, and reporting structures, but it doesn’t include users, assignments, statements, connector secret keys or other sensitive data, or synced transactional data. You can create two sandboxes for each production environment.
- **[Manage User Access to a Salesforce Spiff Sandbox](https://help.salesforce.com/s/articleView?id=sales.spiff_manage_sandboxes.htm&release=264.0.0&type=5)**  
    Control who can access a Spiff sandbox. You can’t access a sandbox with the Spiff mobile app.
- **[Create a Change Set in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_create_changesets.htm&release=264.0.0&type=5)**  
    Use a change set to deploy updates from a sandbox to your production or parent environment.
- **[Validate and Submit a Change Set in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_test_submit_change_sets.htm&release=264.0.0&type=5)**  
    Before submitting a change set to the production environment, validate the change set to check for potential issues that prevent Spiff from merging the changes. However, validating a change set doesn’t verify that the changes result in calculable commission statements. Before submitting your change set, select the necessary dependent items. If you don’t include the dependencies, calculation errors can occur. After you test your changes, submit the change set for approval and deployment.
- **[Review Submitted Change Sets in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_review_change_sets.htm&release=264.0.0&type=5)**  
    Review submitted changes to the parent environment and test, reject, or approve the change set for deployment.
- **[Deploy a Change Set in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_deploy_change_sets.htm&release=264.0.0&type=5)**  
    After you validate and approve your changes, deploy them to the production environment. You can deploy only one change set at a time. Deploy subsequent change sets only after the prior deployment completes.
- **[Manage Sandbox and Deployment Activity in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_manage_deployments.htm&release=264.0.0&type=5)**  
    Track the status of your sandbox environments, review the history of changes, and monitor usage limits. Download change set details for audit records and to troubleshoot issues.
- **[Delete a Sandbox in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_delete_sandboxes.htm&release=264.0.0&type=5)**  
    Deleting a sandbox permanently removes all data in the sandbox. You can’t delete a sandbox that has a subordinate sandbox.
- **[Considerations for Salesforce Spiff Sandboxes and Change Sets](https://help.salesforce.com/s/articleView?id=sales.spiff_sandbox_limits.htm&release=264.0.0&type=5)**  
    When working with Salesforce Spiff sandboxes and change sets, keep these considerations in mind.