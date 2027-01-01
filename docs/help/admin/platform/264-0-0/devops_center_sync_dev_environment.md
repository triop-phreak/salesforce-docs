---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11fe2b5fd926bca8d26c2b9556136b70030dd831f66c059aad7874f3e116cffe
title: Keep Your Development Environment in Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_sync_dev_environment.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_sync_dev_environment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34a290b71fd907f34a8deaa00c9d175cd81c4a2cd8740a349a21280e859c6bc6
description: Use back sync to update your development environment with the latest changes from the first pipeline stage. Keeping your environment current helps maintain compatibility with your team’s changes and reduce merge conflicts.
products:
  - Salesforce Platform
release: "264"
---
# Keep Your Development Environment in Sync

Use back sync to update your development environment with the latest changes from the first pipeline stage. Keeping your environment current helps maintain compatibility with your team’s changes and reduce merge conflicts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not Available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren’t part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

Lifecycle Center tracks which work items were promoted to the first pipeline stage but aren’t yet deployed to your development environment. You can see exactly what’s missing before you sync. When you connect a work item to a development environment, Lifecycle Center notifies you if the environment is out of sync. Run back sync when you begin work or at regular intervals to keep your development environment current.

## Choose a Back Sync Deployment Type

When you start a back sync, select the changes to deploy to your development environment.

- Partial deploy: Deploys only the changes from work items that were promoted to the first pipeline stage but are missing from your development environment. This delta sync is the fastest way to catch up, because it deploys only the changes that you don't already have.
- Full deploy: Deploys all changes from the first pipeline stage branch to your development environment. Select this option if your deployments are failing due to dependent or missing metadata.

## Considerations Before Back Sync

Before the back sync runs, Lifecycle Center checks the status of every work item associated with the development environment. If any work item has a status of **In Progress**, **In Review**, or **Ready to Promote**, Lifecycle Center blocks the sync. Commit and promote those work items, and then run the sync.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_warning.png)

Warning Back sync overwrites unpromoted changes in your development environment. Before you proceed, make sure that your environment doesn't contain any changes that you want to keep.

- **[Run Back Sync](https://help.salesforce.com/s/articleView?id=platform.devops_center_run_back_sync.htm&release=264.0.0&type=5)**  
    Move changes from the first pipeline stage to your development environment. Running a back sync makes sure that you're working with the most up-to-date, approved changes.