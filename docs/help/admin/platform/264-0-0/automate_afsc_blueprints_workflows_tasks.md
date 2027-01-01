---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61b50b63be6d14053eb6c354e1c5d93bd960f71a9b206aaeb2504055be0807df
title: How Blueprints, Workflows, and Tasks Connect in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_blueprints_workflows_tasks.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_workflows_tasks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95243b9cd87b53a11aab4c43f1bfc0f25717cc338b6eb3e61d66b38532a71e50
description: In Regrello, blueprints, workflows, stages, tasks, and fields each play a specific role and work together in a clear hierarchy to automate business processes. Understanding how they connect helps you plan your processes before you start building blueprints and running workflows.
products:
  - Cross Cloud
release: "264"
---
# How Blueprints, Workflows, and Tasks Connect in Regrello

In Regrello, blueprints, workflows, stages, tasks, and fields each play a specific role and work together in a clear hierarchy to automate business processes. Understanding how they connect helps you plan your processes before you start building blueprints and running workflows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d4901e37">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d4901e37 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

Every automated process in Regrello involves five key concepts: blueprints, workflows, stages, tasks, and fields. Each serves a distinct purpose, and they work together in a clear hierarchy.

## Blueprints: The Template

A blueprint is a reusable template that defines the structure of a business process. It specifies the stages, tasks, assignments, fields, and rules that make up the process. Think of a blueprint as the instructions describing what you want to happen, in what order, and who is responsible.

Design blueprints one time and reuse them many times. A single blueprint can generate hundreds of workflows. Create blueprints from scratch, generate them with AI, or upload a file. Create variations of a blueprint to handle different scenarios, such as regions or product lines.

Learn more in [Designing Automation Templates in Blueprints in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints.htm&release=264.0.0&type=5 "Learn how blueprints work as reusable templates for automated workflows in Regrello.").

## Workflows: The Running Instance

A workflow is a single running instance of a blueprint. When you create a workflow from a blueprint, Regrello uses the blueprint's structure to generate the stages and tasks for that specific run. Each workflow has its own data, assignees, and timeline.

For example, if a blueprint defines a supplier onboarding process, each new supplier you onboard gets its own workflow. The blueprint stays the same, but each workflow tracks a separate supplier through the process.

Workflows start running immediately after you create them. Task assignees receive email notifications, and they can complete their work from the email or in the workspace.

Learn more in [Run and Manage Automated Workflows in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_working_with_workflows.htm&release=264.0.0&type=5 "Workflows are the running instance of your process that move through stages and tasks until they complete. Most workflows run from blueprints, but you can also create them directly. Learn how workflows progress, how to track and edit them, who can access them, and how to pause or end them.").

## Stages: The Structure

Stages are groups of related tasks within a blueprint or workflow. They break a process into logical phases. For example, a supplier onboarding blueprint can have stages for Document Collection, Review, and Approval.

Stages can have dependencies on other stages, making sure that work happens in the correct order. When a stage starts, all tasks set to start with the stage become active at the same time. A blueprint requires at least one stage with one task before you can start a workflow from it.

## Tasks: The Work

Tasks are the individual units of work inside a blueprint or workflow. You assign each task to a person, a team, a role, or an AI agent. Tasks can request information through fields and forms, require document uploads, or ask for approvals and signatures.

Tasks don’t all become active at the same time. Each task activates based on its start condition, either when its stage begins or when a prior task completes. When a user or agent completes a task, Regrello passes the information from that task to downstream tasks and triggers the next task automatically.

## Fields: The Data

Fields are how information moves through a workflow. You add fields to tasks to collect data from assignees, such as a date, a document, or a number. After a field has a value, you can share it with downstream tasks so the information flows forward automatically, without requiring assignees to re-enter it at each step.

You create and manage fields from the Fields page, and you can reuse fields across blueprints. You can also create fields from within a task. Learn more in [Collect Information from Users in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_fields_and_forms.htm&release=264.0.0&type=5 "Use fields and forms to request, collect, and pass information through tasks and workflows in Regrello.").

## How They Connect

The relationship follows this pattern:

1. An admin or process owner creates a blueprint that defines the stages, tasks, fields, and rules for a process.
2. A user creates a workflow from that blueprint, generating a running instance of the process with its own data and timeline.
3. Stages in running workflows activate based on their dependencies. When a stage starts, the tasks within it become active.
4. Assignees complete their tasks, filling in fields. Regrello passes field values forward to downstream tasks automatically, until the process finishes.

Changes to a blueprint don’t affect running workflows. To apply changes, publish a new version of the blueprint and create workflows from it.

#### See Also

- [Designing Automation Templates in Blueprints in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints.htm&release=264.0.0&type=5 "Learn how blueprints work as reusable templates for automated workflows in Regrello.")
- [Get Started with Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_get_started.htm&release=264.0.0&type=5 "Regrello automates structured business processes by using blueprints, workflows, and AI agents. Learn the concepts and set up your workspace for the first time.")