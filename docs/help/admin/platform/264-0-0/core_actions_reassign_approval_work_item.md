---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c213836108e732d9c98dac8847d68d3298accde26037c1965ab8b1075d836dfb
title: Reassign Approval Work Item Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/core_actions_reassign_approval_work_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.core_actions_reassign_approval_work_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 873f0fa18f4c9d055657ceca2a5b14b57a662c9e94b0f8a1783b244d0b79e6c7
description: Use this action to reassign an ongoing approval work item.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Reassign Approval Work Item Action

Use this action to reassign an ongoing approval work item.

| required editions |
| --- |
| [View supported editions for Flow Approval Processes.](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&language=en_US) |

## Special Access Rules

- To use this action, you need the Approval Admin user permission.

To reassign an approval work item, go to Flow Builder, add an Action element to your Screen flow. In the New Action field, enter Reassign and select **Reassign Approval Work Item**.

## Set Input Values

 
| Field | Description |
| --- | --- |
| **Approval Work Item ID** | This is a required field. ID of the approval work item to be reassigned. |
| **New Assignee ID** | This is a required field. ID of the user, group, or queue that you want to reassign the approval work item to. |
| **Comments** | This is an optional field. Comments entered by the approval admin about why they reassigned the approval work item. |

## Usage

- This action requires API version 62.0 or a later version in the flow.
- You can only reassign an approval work item is it's status is Assigned.