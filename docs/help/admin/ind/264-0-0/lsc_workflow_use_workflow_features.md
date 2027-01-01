---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 121f1e4754523b6878a4d13b4874e3208ba88430acb17b7a97c4451543cc87b9
title: Life Sciences Workflow Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_workflow_use_workflow_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_use_workflow_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7026961a047509c2aaabb02e393b686717e2a1e7a720f8ef4ea3f080b72081c2
description: Life Sciences workflows guide you through your daily tasks, keeping you focused and on track. When configured, you get a step-by-step view of activities and stages directly on the record detail page. Checklists help you understand your next steps, and validations make sure changes are accurate.
products:
  - Life Sciences
release: "264"
---
# Life Sciences Workflow Features

Life Sciences workflows guide you through your daily tasks, keeping you focused and on track. When configured, you get a step-by-step view of activities and stages directly on the record detail page. Checklists help you understand your next steps, and validations make sure changes are accurate.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

If an object has a Life Sciences workflow configured, you can see some or all of these features. The workflow path and the available options depend on your Salesforce admin’s workflow configuration, the record stage, and your current context.

## Workflow Status and Progress

A color-coded progress bar at the top of the record detail page shows each stage of the workflow. The record’s current stage is blue, and completed stages are green.

## Workflow Actions

At each stage of the workflow, your permissions to create, edit, or delete records are determined by your admin’s workflow configuration and your current role or context.

The action buttons on the record detail page also depend on the current workflow stage and your context. For example, when a visit is in a Draft state, you could see the Get Signature, Submit, and Email actions. In the Submitted state, you could see only the Email action.

## Checklists

On the record detail page, some Update Record actions include a checklist of the steps that are required to move the record to the next stage. Actions that have a checklist include an infobubble icon.

To see the checklist, tap or click the infobubble icon. Completed tasks show a green checkmark, while incomplete tasks icons show a red X.

## Validation Rules

When you perform an action, validation rules check that your changes follow business processes and policies. A notification shows you all issues and indicates whether you need to correct an error to proceed, or if you can continue with warnings.

#### See Also

- [Workflows for Life Sciences](https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_overview.htm&release=264.0.0&type=5 "Life Sciences Customer Engagement workflows automate your business processes and guide users through their tasks with clear steps. Configure the permissions and actions for each step of the workflow based on the users' context and role. Implement custom validations to make sure that users follow business processes, and provide checklists to help users understand how to use the workflow. These workflows are supported both online and offline in the Life Sciences Cloud mobile app.")