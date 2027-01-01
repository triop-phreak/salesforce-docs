---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc2538a6208c886397ab58e4314ddb0e2a28425a274f1667621025bdc44b8d7e
title: Available Changes List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_work_item_available_changes_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_available_changes_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a930ca8682a70dc66ef41f428aa4694ba5a8dfdfc7a5be8bc433dee1f4866dd0
description: When you connect a source-tracked development environment to a work item and pull changes, DevOps Center displays a list of all files that it has identified as changed. These changes aren’t associated with the work item until you select and commit them to the source control repository. After a change is committed, it no longer appears in the Available Changes list.
products:
  - Salesforce Platform
release: "264"
---
# Available Changes List

When you connect a source-tracked development environment to a work item and pull changes, DevOps Center displays a list of all files that it has identified as changed. These changes aren’t associated with the work item until you select and commit them to the source control repository. After a change is committed, it no longer appears in the Available Changes list.

Any changes that you don’t select and commit are again displayed in the Available Changes list. The changes are available to include in this work item (in another commit) or in another work item after you click the Pull Changes button.

In the work item Changes tab, DevOps Center lists all files that source tracking has identified as changed (1). DevOps Center also lists how many files were pulled and how many new files are available to pull (2). DevOps Center can retrieve approximately 40 changes at a time. You can keep clicking **Pull Changes** until all changes are listed.

If you excluded metadata from being pulled in the .forceignore file, we show you how many files were ignored during the pull operation (2). If you deleted files in your development environment, they’re marked as REMOVE (3).

If your changes list contains many items, all columns in the list are sortable. Click the column header to sort (4).

![Work Item Changes tab that shows how many files were pulled, how many are available to pull, and how many files were ignored. It also indicates if the files were added, changed, or removed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/work-item-changes-list.png)

## If You Change Your Mind After You Commit Changes

Let’s say you commit changes for the work item but decide to remove some or all of the changes from the work item. In this case, you can change the Status of the work item to Never if you haven’t yet promoted the changes to the first pipeline stage. When you change the status to Never, the source tracking for all the included changes is reset. The changes are returned to the available changes list, where they can be committed in another work item. See [Change Work Item Status to Never](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_never.htm&release=264.0.0&type=5 "Use the Never status when plans change, when you need to start over, or when a change conflicts with another work item’s promotion.") for more details.

## Connect to a Source-Tracked Sandbox

DevOps Center requires a source-tracked sandbox as your development environment, so we can identify what files and metadata have changed. If your current development environment doesn’t have source tracking enabled, you have two options to enable it: directly in a specific sandbox, or in production for all developer sandboxes.

- If you enable the feature directly in the sandbox, you don’t have to refresh the sandbox. Any new changes are source tracked.
- If you enable the feature in production, you must refresh the sandbox. After you refresh the sandbox, you must reconnect it in DevOps Center. See [Swap a Development Environment](https://help.salesforce.com/s/articleView?id=platform.devops_center_dev_environment_swap.htm&release=264.0.0&type=5 "Swap a development environment with another development environment. If your development environment is a Developer or Developer Pro sandbox that was recently refreshed, the connection to the existing environment is no longer valid. You must swap the sandbox to reestablish the connection to it in DevOps Center.").

For more information on enabling source tracking, see Salesforce Help: [Enable Source Tracking in Sandboxes](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_enable_source_tracking.htm&language=en_US).

## If Your Changes Include Deleted Metadata

When you delete a component in the development environment and pull the change, it appears as a REMOVE change type. When you commit and subsequently promote this change, the component is removed from the target stage, leveraging the Metadata API destructive changes functionality.

If the files currently exist in the source control repo, you can commit deleted files by themselves. If the files don’t exist in the source control repo, you must commit another change with the removed files before you can create a change request for the work item.

At the top of the work item, you see a warning message.

![Create Review Blocked warning.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/work-item-review-blocked.png)