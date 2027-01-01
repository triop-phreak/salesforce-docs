---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db100214d41a3556a0ef393875f5c3c4e750ca54748b9b381865f1175fd9d6c9
title: Cancel Approval Submission Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/core_actions_cancel_approval_submission.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.core_actions_cancel_approval_submission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7643d6dfd18422ebd8fe7b33f759ad4d2613b61cfc72435ec6419939b1e3cba3
description: This action cancels an ongoing approval submission and related child approval work items.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Cancel Approval Submission Action

This action cancels an ongoing approval submission and related child approval work items.

| required editions |
| --- |
| [View supported editions for Flow Approval Processes.](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&language=en_US) |

## Special Access Rules

- To use this action, you need the Approval Admin user permission.

To cancel an approval submission, go to Flow Builder, add an Action element to your screen flow. In the New Action field, enter Cancel and select **Cancel Approval Submission**.

## Set Input Values

 
| Field | Description |
| --- | --- |
| **Approval Submission ID** | This is a required field. ID of the approval submission that you want to cancel. |
| **Comments** | This is an optional field. Comments that the approval admin enters on why the submission is canceled. |

## Usage

- This action requires API version 62.0 or a later version in the flow.
- You can only cancel an approval submission if it's status is In Progress or Suspended.