---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42842ae4cb3917875636ed0ed693e5af62f0bc1550112edd8176485694781706
title: Considerations for Salesforce Spiff Sandboxes and Change Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_sandbox_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_sandbox_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c5c6567816bd85a83edeaa01770828342bc6bbbfdeb79d754acf8215798143f
description: When working with Salesforce Spiff sandboxes and change sets, keep these considerations in mind.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Considerations for Salesforce Spiff Sandboxes and Change Sets

When working with Salesforce Spiff sandboxes and change sets, keep these considerations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

- Spiff sandboxes support at least 100,000 records, regardless of your license count. If your environment exceeds 100 licenses, multiply that number by 1,000—up to a maximum of 1,000,000 records. For example, 250 licenses yields a 250,000-record limit, while 1,500 licenses caps at 1,000,000.
- If you reach your sandbox record limit, Spiff prevents you from syncing connectors.
- Quota Types are not counted against your sandbox record limit. In existing sandboxes, Spiff removes Quota Types from the record limit count when you create or delete a Quota Type in that sandbox.
- You can't include Quota Types in change sets. Spiff doesn't detect them as changed items in a sandbox, and you can't deploy them to a production org. Spiff clones Quota Types from the parent environment when you create a sandbox. Cloned Quota Types have IDs that match those in the parent environment, so formula references resolve correctly after deployment. Quota Types created directly in the sandbox don't have a matching ID in the parent environment and can't be deployed with a change set.
- You can include statement configuration for a soft-deleted payout rule in a change set. Spiff keeps that payout rule available on statements and in reporting.
- Change sets don’t include table preferences that one user sets on a statement. Those preferences stay with that user.
- You can’t edit a statement while a change set deployment is in progress.
- A Spiff sandbox can use a different Salesforce connector than its parent environment.
- If you include a container item deletion in a change set, such as a folder deletion, Spiff deletes all container item contents, such as worksheets, in the parent environment. Only the deleted container item appears in the change set log.
- The System Activity Log in the parent environment associates a deployment with the deployer, not with the user who made the changes in the sandbox. For information about who made specific changes in a sandbox, review the System Activity Log in the originating sandbox. See [System Activity Log](https://help.salesforce.com/s/articleView?id=sales.spiff_log.htm&release=264.0.0&type=5 "Find version history for all your Salesforce Spiff payout rules, data filters, and variables and an audit trail for login attempts, team and user changes, plan and quota assignments, approvals, and adjustments.").
- Records that you add directly to a parent environment appear as item deletions in the sandbox's View Changes window. When you submit these item deletion records in a change set, Spiff deletes the records from the parent environment.
- If you make identical updates to the same record in both the parent environment and the sandbox, Spiff reconciles them when the name and value match. These reconciled items appear in the Unique Records Linked section of the change set.
- You can sync a sandbox only manually. Spiff doesn't sync and calculate sandboxes daily, as in production.
- If a calculation is in progress when a change set deployment begins, Spiff doesn’t block the deployment. Because Salesforce Spiff processes calculations as a queue of individual statement runs, each job captures its data the moment the job starts. If a deployment occurs mid-calculation, then jobs that started before the deployment complete with the data that existed previous to the deployment, and jobs that started after the deployment complete with the data introduced by the new deployment. There’s no way to distinguish which statements calculated with the old data versus the new data within the same run. To ensure data integrity and guarantee that every statement reflects the updated deployment data, restart the calculation after the deployment fully completes.
- Partial sandboxes have 10% of the compute capacity of a production environment. Don't use them for performance testing.