---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 984452cf4798b8bd0dc3bba4f7d8fda5d73d90cc0fd85ce77c8717d711167f79
title: Manage Life Sciences Workflows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_workflow_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 314dfc12b9f875ee57c20dbe20dba6d773d0e970334a2437d35e6073a5d00a21
description: To streamline your business processes, create tailored Life Sciences Customer Engagement workflows.
products:
  - Life Sciences
release: "264"
---
# Manage Life Sciences Workflows

To streamline your business processes, create tailored Life Sciences Customer Engagement workflows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

You can manage Life Sciences workflows from the Workflow Configuration tile in the Admin Console. From the Workflow Paths page, you can:

- Search the list of workflow paths, and sort by column to find the workflow you need.
- Get details about each workflow path, such as the object and record type it applies to, its status, and its controlling field.
- Create a workflow path.
- Clone a workflow path.
- Open or edit a workflow path to modify its details, activate it, or deactivate it.

## Deployment of Workflow Records

You can move Life Sciences workflow configuration records between orgs with Data Loader. Include the related stage objects, paths, stages, operations, conditions, actions, and action assignments. A Lightning record page deployment alone doesn't transfer this configuration.

Use the appropriate Salesforce deployment tools to deploy referenced metadata and customer-authored code. Resolve references for the target org, including record types and script assignments, before activating the workflow. Test the target configuration with its intended users and supported apps.

Customers own their workflow configuration. Keep a versioned export and dependency inventory so that you can compare changes, reproduce a deployment, and restore a prior configuration.

## Clone and Update a Workflow

Cloning is the starting point for customization. Review the action definitions, scripts, and other dependencies referenced by the copy before editing them. Note that cloning the path doesn't create an independent copy of every dependency.

As a prerequisite before replacing an active workflow, make sure you prepare and verify the replacement configuration first. Deactivate the previous path for the applicable object and record type, then activate the replacement and verify access. Include a recovery plan for restoring the previous configuration if verification fails.

- **[Configure Life Sciences Workflow Actions](https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_configure_actions.htm&release=264.0.0&type=5)**  
    Before you configure a workflow path, create the actions that users can perform on an object. When you define the workflow path, you can assign these actions at each stage in the workflow.
- **[Configure Life Sciences Workflow Paths](https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_configure_path.htm&release=264.0.0&type=5)**  
    Create workflow paths for each object and record type to meet your business needs. At each stage of the record’s lifecycle, define user permissions and the actions that users can take.
- **[Add Custom Scripts for Life Sciences](https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_create_custom_scripts.htm&release=264.0.0&type=5)**  
    Custom scripts help you make sure that Life Sciences records meet your business rules. Each time a user performs an action that's part of a Life Sciences workflow, validation scripts run to prevent incorrect actions or alert users about errors. Checklist scripts show an info icon on Update Record actions so that users can see the next steps to take in the workflow. Visit action validation scripts validate business rules when a user saves, signs, or submits a visit.
- **[Assign Custom Scripts to Life Sciences Workflow Objects](https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_assign_custom_scripts.htm&release=264.0.0&type=5)**  
    To enforce business rules throughout a Life Sciences workflow, assign the validation scripts and checklists that apply to each stage object.

#### See Also

- [Data Loader Guide](https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/data_loader_intro.htm)