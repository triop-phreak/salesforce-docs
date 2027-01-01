---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fff7c8cca456b7ae6072550f29c50df6791886da93b294e9025c43ccb6f05153
title: Understand Life Sciences Workflows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_workflow_understand.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_understand.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a29a471cce856c02c32074bdfbde7f0739195b7c031aeda23e558b09a141557
description: Life Sciences Customer Engagement workflows outline the journey of an object through various stages and help you manage different statuses, actions, and record permissions. Get familiar with these terms, and understand how each part supports the overall workflow configuration.
products:
  - Life Sciences
release: "264"
---
# Understand Life Sciences Workflows

Life Sciences Customer Engagement workflows outline the journey of an object through various stages and help you manage different statuses, actions, and record permissions. Get familiar with these terms, and understand how each part supports the overall workflow configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Review the diagram to learn about the four main components of a Life Sciences workflow.

![Diagram showing the four main components of a Life Sciences workflow: The Stage Object (The Anchor), The Workflow Path (The Lifecycle), Stage Operations (The Brains/Gatekeeper), and Stage Operation Actions (The Buttons)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_workflow_steps.png)

For an example workflow configuration, see [Set Up Workflow Actions for Medical Inquiry Management](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_workflow_actions.htm&release=264.0.0&type=5 "Define relevant workflow actions for tasks that users must perform in the medical inquiry process, such as inquiry submission, assignment, and more. With the help of workflow actions, you can show contextual action buttons on the Inquiry record detail page depending on the current stage of the inquiry workflow. For example, the Submit button appears when the inquiry is ready to be submitted by the sales representative.") and [Set Up the Workflow Stages to Manage Medical Inquiries](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_set_workflow_path.htm&release=264.0.0&type=5 "Enhance efficiency, maintain compliance, and promote data integrity with configurable workflow paths. The workflow outlines the journey of an object through various stages and helps you manage the different statuses, actions, and record permissions. For the medical inquiry process, set up a workflow path based on the Inquiry object and its different stages.").

## Workflow Path

The workflow path is the object’s overall workflow, and the path from one stage in the workflow to the next. An object can have multiple workflow paths configured that vary by record type.

Life Sciences workflows show progress in a custom progress bar on the record detail page. They don’t use the standard Path component.

For Event Management, configure a path on Managed Event and use its existing Status field. Add the Life Sciences Event Workflow component to the Managed Event record page. This is different from configuring standard Salesforce Path on the activity Event object.

The Life Sciences workflow doesn't provide standard Path's configurable Guidance for Success or key-field display. Use checklist scripts for action-related guidance and the record page for event fields. For more information, see [Event Management Workflow](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_workflow.htm&release=264.0.0&type=5 "Configure the event lifecycle, role-based actions, and record permissions with Life Sciences workflows. Use the Managed Event object's Status field and add the Life Sciences Event Workflow component to the Managed Event record page.").

A stage object identifies the object governed by a workflow configuration. That doesn't mean every Life Sciences component supports every standard or custom object. Use the component and object documented for the feature you're configuring.

## Stage Object

The stage object is the object for which you configure a workflow path, for example, Inquiry, Managed Event, or Account. When you create and save a workflow path, stage object records are created automatically. One stage object record is created for each object that has a workflow configured.

## Workflow Actions

Workflow actions are the actions that users can perform as part of the workflow.

## Workflow Stage Value

Workflow stage values are the steps in the object’s workflow path. A controlling picklist field determines the stages. For example, if the Status field is the controlling field on a workflow for the Inquiry object, the workflow path often includes stages such as New, Working, Escalated, and Closed.

## Stage Operation

Stage operations are a grouping of conditions that the record must meet to grant permissions and determine the actions that are available to users. You define stage operations for each stage in the workflow.

## Stage Operation Conditions

Stage operation conditions are the specific conditions within the stage operation that a record must meet to grant permissions and make actions available to users. If the conditions aren’t met, the permissions and actions aren’t granted. You define stage operation conditions for each stage operation within each stage of the workflow.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Stage operation conditions that involve UI permission prototype checks don't support custom fields. These checks determine button visibility before a record exists or user input is captured, so they can't evaluate custom field values that a user enters while creating a record.

## Stage Operation Actions

Stage operation actions are the actions that are available to users when the stage operation is applied to a particular stage in the workflow path. You create workflow actions separately, and then you assign them as stage operation actions for each stage in the workflow's path.

## Custom Scripts

Custom scripts are Lightning web components that validate user actions or provide checklists to help users understand the tasks to complete.