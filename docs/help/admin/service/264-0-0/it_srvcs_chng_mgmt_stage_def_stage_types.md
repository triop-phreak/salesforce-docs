---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d04fa45ac25a867a5577a5e9cdb604790a3c0acd1134cb9abf83594046166af
title: Stage Definitions for Change Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_chng_mgmt_stage_def_stage_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_chng_mgmt_stage_def_stage_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c3d0e3455c1cac1c0996729ca52fa33b9f0e7d42229e5ecf8744c3e16ed2996
description: Use predefined stage templates for emergency, standard, and normal changes to apply the correct stages, transitions, and tasks for each change type.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Stage Definitions for Change Types

Use predefined stage templates for emergency, standard, and normal changes to apply the correct stages, transitions, and tasks for each change type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## What It Does

Stage management provides predefined templates to streamline the change request process. These templates include preconfigured stages, allow stage transitions and recommended tasks for each stage. After you’ve captured the stages, transitions, and tasks, you can define a stage assignment rule. Assign stages to different types of changes:

- Emergency changes: Urgent changes that arise from an unexpected error and require immediate attention
- Standard changes: Low-risk, frequently repeated, and pre-approved changes
- Normal changes: Non-emergency changes that don’t have a defined, pre-approved process

Each change type can have its own lifecycle. You can create a stage definition and capture the transition for each stage in the setup.

## Emergency Change

The stage definition for an emergency change is a predefined template with a smaller subset of stages compared to a Standard Change.

- Stages: An emergency change request goes through a defined set of stages, including New, Approved, Planning, and Closed. The template provides a simplified process for these urgent changes.
- Allowed transitions: The template defines the transitions allowed between stages. For example, from the New stage, an emergency change can move only to an Approved or Canceled status.
- Recommended tasks: The template also recommends a set of tasks for each stage. For the New stage, the predefined tasks are Initiate Emergency Change Request, Gather Initial Information, and Risk Mitigation Plans. These tasks are all defined as Manual Tasks.

## Standard Change

The stage definition for a Standard Change is a predefined template that simplifies the process for low-risk, pre-approved changes.

- Stages: A standard change goes through a defined set of stages, including New, Scheduled, Open, Implementing, and Closed.
- Allowed transitions: The template defines the transitions allowed between stages, ensuring a controlled and predictable workflow.
- Recommended tasks: The template also recommends a set of tasks for each stage to ensure consistency. For the New stage, the predefined tasks are Submit Request for Change (RFC) and Initial Validation.

## Normal Change

The stage definition for a normal change is a predefined template that simplifies the process for non-emergency changes without a pre-approved workflow.

- Stages: A normal change request goes through a defined set of stages, including New, Open, Approved, and Planning.
- Allowed transitions: The template defines the transitions allowed between stages, ensuring a controlled and predictable workflow.
- Recommended tasks: The template also recommends a set of tasks for each stage to ensure consistency. For the New stage, the predefined tasks are Submit Request for Change (RFC) and Initial Review.