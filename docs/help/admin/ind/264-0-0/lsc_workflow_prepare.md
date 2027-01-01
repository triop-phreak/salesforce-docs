---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c1be4e8a4d4966637cd15a3b85c164725ce991e78860fc09840013de20c5625
title: Prepare to Configure a Life Sciences Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_workflow_prepare.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_prepare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b4bafce527afd24829c8d65844d71a2e393e431283f33af34ea1998827cc77b
description: Life Sciences Customer Engagement workflows are a highly customizable way to streamline work for your field teams. To make sure your workflows function as expected, review these planning steps to avoid gathering information or make decisions during setup.
products:
  - Life Sciences
release: "264"
---
# Prepare to Configure a Life Sciences Workflow

Life Sciences Customer Engagement workflows are a highly customizable way to streamline work for your field teams. To make sure your workflows function as expected, review these planning steps to avoid gathering information or make decisions during setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Step 1: Outline the Workflow

Identify the business process that you want to automate and break down the workflow into logical steps or stages. For example, a common Inquiry process can include stages such as New, Working, Escalated, and Closed.

## Step 2: Define Workflow Objects and Permissions

Identify the parent object that you want the workflow to run on, and any related objects. Determine the permissions users need to create, edit, or delete parent or child records at each stage in the object's workflow.

## Step 3: Identify the Workflow's Controlling Picklist Field

Identify the picklist field on the workflow object that controls the stages in the workflow. The values assigned to this controlling picklist field determine the stages that appear in the workflow builder. If Salesforce manages the picklist values for that field, you can't add new values, which means you can't add new stages to the workflow.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_tip.png)

Tip We recommend setting the controlling picklist field to read-only on the page layout to prevent users from editing the field directly and bypassing the workflow.

Making a field read-only on a page layout restricts editing through that page. It doesn't enforce workflow transition rules for APIs, imports, or integrations. Define the required server-side checks for those write-paths separately.

For Managed Event, use the existing Status field. Also identify which status values belong in the Concluded Event Status setting. This setting determines the concluded classification, independent of workflow stage labels and permissions.

## Step 4: Identify Fields for Workflow Conditions

Each workflow stage operation includes conditions that must be met so that users can work with records and take actions. Identify the fields on the parent object or related objects that are required to set up these conditions.

## Step 5: Plan Actions for Each Workflow Stage

Workflow actions can update records, launch a platform event, invoke a Lightning web component, or open a custom URL. Outline the actions that you want to make available to users at each stage in the workflow. This way, you can identify the record fields or other components that the actions use or update.

## Step 6: Consider Validation Rules and Checklists

Validation rules and checklists help you maintain data integrity and enforce business rules. For validation rules, consider what conditions must be met for a record to move to the next stage in the workflow. For checklists, identify any necessary steps that you want to outline for users so that they know how to move a record to the next stage.

For Event Management, readiness checklists and blocking workflow checks are customer-authored. There is no configurable per-stage Guidance for Success. Specify the rule, the workflow actions it applies to, the information shown to users and whether a failure should block the action. A checklist alone doesn't create a blocking validation.