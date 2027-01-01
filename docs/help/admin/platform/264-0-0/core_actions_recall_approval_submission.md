---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8ac51d703f4c8f21f6e6ccbd1ebf35c5c26238139cb80cd80de5ebcfc5f32a8
title: Recall Approval Submission Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/core_actions_recall_approval_submission.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.core_actions_recall_approval_submission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0030a769f2ba056f7733cb4932e9d5c0e89a06bca7a90c5586fec7be665879fe
description: Use this action to recall an ongoing approval submission.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Recall Approval Submission Action

Use this action to recall an ongoing approval submission.

| required editions |
| --- |
| [View supported editions for Flow Approval Processes.](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&language=en_US) |

## Special Access Rules

- To use this action, you need the Approval Admin user permission.
- To run this action, you need to be a submitter of this approval submission.

To recall an approval submission, go to Flow Builder, add an Action element to your flow. In the New Action field, enter Recall and select **Recall Approval Submission**. This action is supported in screen flows, autolaunched flows, and record-triggered flows.

## Set Input Values

 
| Field | Description |
| --- | --- |
| **Approval Submission ID** | This is a required field. ID of the approval submission to be recalled. |
| **Comments** | This is an optional field. Comments entered by the approval admin or approval submitter about why they recalled the approval submission. |

## Usage

- This action requires API version 62.0 or a later version in the flow.
- You can only recall an approval submission if it's status is In Progress or Suspended.