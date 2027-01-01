---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb7df75b54c8c9c3bb1be0b76e52bd7370cf24427f4872002296c1180b5d4340
title: Designing Automation Templates in Blueprints in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_blueprints.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f3087102a5c0ca3d1c4859ad1b72a043c8659db6ff431d6f5736018ce64068b
description: Learn how blueprints work as reusable templates for automated workflows in Regrello.
products:
  - Cross Cloud
release: "264"
---
# Designing Automation Templates in Blueprints in Regrello

Learn how blueprints work as reusable templates for automated workflows in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d36081e37">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d36081e37 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Getting Started with Blueprints

Blueprints are reusable templates for automated workflows. They're a structured process with a defined beginning and end. Create a blueprint first, and then start workflows from it to run your process. To learn about how blueprints relate to workflows, fields, and tasks, see [How Blueprints, Workflows, and Tasks Connect in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_workflows_tasks.htm&release=264.0.0&type=5 "In Regrello, blueprints, workflows, stages, tasks, and fields each play a specific role and work together in a clear hierarchy to automate business processes. Understanding how they connect helps you plan your processes before you start building blueprints and running workflows.").

## Creating a Blueprint

Start by creating a blueprint that defines your process. Give it a name and description, and configure basic settings. Learn more in [Create an Automation Template with a Blueprint in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_blueprint.htm&release=264.0.0&type=5 "Use AI to generate a blueprint by describing your process and optionally uploading supporting documents. You can also build a blueprint from scratch or import one from another workspace. Anyone with the Creator role can generate blueprints in Regrello.").

## Adding Stages

Organize your blueprint into logical phases by adding stages. Stages group related tasks together and control when each part of the workflow runs. Learn more in [Stages in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_stages.htm&release=264.0.0&type=5 "Stages organize the tasks in a blueprint into logical phases. Use stages to break a process into manageable milestones and control when each part of the workflow runs.").

## Configuring Tasks

Add tasks to your stages to define the work people or AI agents need to complete. Configure task details such as assignees, due dates, and required information. Learn more in [Tasks in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_configure_tasks.htm&release=264.0.0&type=5 "Tasks are the individual units of work in a blueprint. Configure tasks to collect the right information, route work to the right people, and shape how each step behaves at run time.").

## Working with Fields and Forms

Define the data that your blueprint collects by adding fields. Create forms to organize how users see and complete those fields. Fields can be required or optional, and you can create custom field types to match your data needs. Learn more in [Collect Information from Users in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_fields_and_forms.htm&release=264.0.0&type=5 "Use fields and forms to request, collect, and pass information through tasks and workflows in Regrello.").

## Organizing with Tags

Use tags to categorize and filter blueprints and workflows. Tags help teams find related work and organize processes by department, product line, or any other criteria. Learn more in [Organize Workflows with Tags and Tag Categories in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tags_and_categories.htm&release=264.0.0&type=5 "Use tags to classify blueprints and workflows in Regrello. Use tag categories to organize your tags in the list of tags. You can filter workflows by tags in the Home page workflow list view.").

## Publishing Your Blueprint

After you configure your blueprint, publish it to make it available for creating workflows. Publishing creates the first version. Learn more in [Publish a Blueprint in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_publish.htm&release=264.0.0&type=5 "Publish a blueprint to make it available for others to use in Regrello.").

## Linking Multiple Blueprints

A linked blueprint nests a child blueprint inside a parent as a sub-process. The linked blueprint doesn't run independently. The parent tracks the child's progress and can receive output fields back from it. At run time, both appear on the Home page as independent workflows. Access levels don't inherit between parent and child. A blueprint can contain up to four linked blueprints. Learn more in [Build Complex Processes with Linked Blueprints in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_linked.htm&release=264.0.0&type=5 "Build complex, multi-stage processes by linking multiple blueprints together in Regrello. Reuse existing blueprints as building blocks so one workflow can automatically trigger and track another as part of a larger operation.").

## Blueprint Versions

Every time you publish a blueprint, Regrello creates a new version of the blueprint and updates the change log to include the new version. Admins and editors can add version notes when publishing a new version and restore any previous version. There's no limit on the number of versions a blueprint can have, so teams can evolve and improve their processes over time. Learn more in [Manage Blueprint Versions in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_manage_versions.htm&release=264.0.0&type=5 "Create new versions of blueprints, review change history, and restore a previous version in Regrello.").

## Blueprint Variants

Blueprints can include multiple variants to support different scenarios, such as regions, product lines, or customer types. Variants are alternate versions of a standard blueprint that run different stages and tasks based on conditions you define, such as a single-select field value. Every variant collects the same data as the standard blueprint but routes the work differently. When a workflow starts, it evaluates the conditions. Each variant has its own version history and Blueprint ID. Learn more in [Customize How a Blueprint Runs Based on Criteria with Variants in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_variants.htm&release=264.0.0&type=5 "Use variants to adapt a published blueprint for different teams, regions, or scenarios while preserving the original blueprint.").

## Conditional Branching

Blueprints support conditional logic that routes work down different paths based on field values, dates, or other criteria. For example, route high-value orders through an additional approval stage, or send international orders through customs documentation tasks. With conditional branching, you create flexible processes that adapt to different scenarios without creating separate blueprints. Learn more in [Split a Blueprint's Path in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_split_path.htm&release=264.0.0&type=5 "Route workflows down different paths based on field values from earlier stages. Use conditional branching when different inputs lead to different stages, approvals, or outcomes.").

## Locked Workflows

Lock published blueprints to prevent changes to workflows after they start running. Locked workflows can't have their stages, tasks, or structure modified while the workflow is in progress. Locking ensures process consistency and prevents accidental changes to in-progress work. Admins can still make changes to locked workflows. Learn more in [What You Can and Can't Do in Locked Workflows in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_lock_restrictions.htm&release=264.0.0&type=5 "Understand which actions are permitted or restricted in locked workflows in Regrello.").

## Additional Blueprint Features

Blueprints include several features that help you organize, track, and manage your automated processes:

- Workflow reference IDs: Assign unique identifiers to workflows created from a blueprint. See [Manage Workflow Reference IDs in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_referenced_ids_for_workflows.htm&release=264.0.0&type=5 "Set up unique reference IDs so Regrello automatically assigns a trackable identifier to every workflow created from a blueprint, or turn off reference IDs when you no longer need them.").
- Autogenerate workflow names: Create dynamic workflow names by using field values. See [Autogenerate Workflow Names with Merge Fields in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_workflow_naming.htm&release=264.0.0&type=5 "Create a naming convention for workflows so each workflow started from a blueprint gets a consistent, descriptive name based on field values in Regrello.").
- Collaborative editing: Multiple people can work on the same draft blueprint at the same time. See [Collaborative Blueprint Editing in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_collaborative_editing.htm&release=264.0.0&type=5 "Multiple people can work on the same draft blueprint at the same time. Regrello shows who else is editing and updates everyone's view in real time.").
- Dynamic due dates: Automatically adjust task due dates when upstream tasks complete early or late. See [Set Up Dynamic Due Dates in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_dynamic_due_dates.htm&release=264.0.0&type=5 "Configure a blueprint to automatically shift downstream task due dates when upstream tasks complete late or early in Regrello.").

To learn more, explore these links.

- **[Create an Automation Template with a Blueprint in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_blueprint.htm&release=264.0.0&type=5)**  
    Use AI to generate a blueprint by describing your process and optionally uploading supporting documents. You can also build a blueprint from scratch or import one from another workspace. Anyone with the Creator role can generate blueprints in Regrello.
- **[Stages in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_stages.htm&release=264.0.0&type=5)**  
    Stages organize the tasks in a blueprint into logical phases. Use stages to break a process into manageable milestones and control when each part of the workflow runs.
- **[Tasks in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_configure_tasks.htm&release=264.0.0&type=5)**  
    Tasks are the individual units of work in a blueprint. Configure tasks to collect the right information, route work to the right people, and shape how each step behaves at run time.
- **[Collect Information from Users in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_fields_and_forms.htm&release=264.0.0&type=5)**  
    Use fields and forms to request, collect, and pass information through tasks and workflows in Regrello.
- **[Set Up Dynamic Due Dates in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_dynamic_due_dates.htm&release=264.0.0&type=5)**  
    Configure a blueprint to automatically shift downstream task due dates when upstream tasks complete late or early in Regrello.
- **[Import a Blueprint from Another Workspace](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprint_transfer.htm&release=264.0.0&type=5)**  
    Export a published blueprint from one workspace and import it into another workspace in Regrello. During import, review and map the blueprint's dependencies to your workspace.
- **[Organize Workflows with Tags and Tag Categories in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tags_and_categories.htm&release=264.0.0&type=5)**  
    Use tags to classify blueprints and workflows in Regrello. Use tag categories to organize your tags in the list of tags. You can filter workflows by tags in the Home page workflow list view.
- **[Autogenerate Workflow Names with Merge Fields in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_workflow_naming.htm&release=264.0.0&type=5)**  
    Create a naming convention for workflows so each workflow started from a blueprint gets a consistent, descriptive name based on field values in Regrello.
- **[Split a Blueprint's Path in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_split_path.htm&release=264.0.0&type=5)**  
    Route workflows down different paths based on field values from earlier stages. Use conditional branching when different inputs lead to different stages, approvals, or outcomes.
- **[Customize How a Blueprint Runs Based on Criteria with Variants in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_variants.htm&release=264.0.0&type=5)**  
    Use variants to adapt a published blueprint for different teams, regions, or scenarios while preserving the original blueprint.
- **[Manage Workflow Reference IDs in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_referenced_ids_for_workflows.htm&release=264.0.0&type=5)**  
    Set up unique reference IDs so Regrello automatically assigns a trackable identifier to every workflow created from a blueprint, or turn off reference IDs when you no longer need them.
- **[Customize Blueprint Behavior in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_customize_behavior.htm&release=264.0.0&type=5)**  
    Customize how a blueprint behaves at run time. Configure naming conventions, reference IDs, variants, and other settings to standardize and control the workflows that run from a blueprint.
- **[Build Complex Processes with Linked Blueprints in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_linked.htm&release=264.0.0&type=5)**  
    Build complex, multi-stage processes by linking multiple blueprints together in Regrello. Reuse existing blueprints as building blocks so one workflow can automatically trigger and track another as part of a larger operation.
- **[Publish a Blueprint in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_publish.htm&release=264.0.0&type=5)**  
    Publish a blueprint to make it available for others to use in Regrello.
- **[Blueprint Limits in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprint_limits.htm&release=264.0.0&type=5)**  
    Blueprints have limits on the number of tasks, fields, and form items they can contain. These limits help you avoid the performance issues that come with oversized blueprints.

#### See Also

- [How Blueprints, Workflows, and Tasks Connect in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_workflows_tasks.htm&release=264.0.0&type=5 "In Regrello, blueprints, workflows, stages, tasks, and fields each play a specific role and work together in a clear hierarchy to automate business processes. Understanding how they connect helps you plan your processes before you start building blueprints and running workflows.")
- [Data Sources in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_data_sources.htm&release=264.0.0&type=5 "Data sources are tables of structured reference data, such as supplier lists, customer catalogs, or parts databases. Admins import data sources into Regrello so users can look up and validate that data in workflows and tasks.")
- [Creating and Starting a Workflow in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_start_workflow.htm&release=264.0.0&type=5 "Create a workflow from a blueprint, bulk-start many workflows from a CSV file, or start a workflow by sending an email to begin automating your business process.")