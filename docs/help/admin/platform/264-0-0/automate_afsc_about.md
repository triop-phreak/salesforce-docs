---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b9048b3f8acb22e4124aeaaa23cf92529f4c45e212762bc505a350bebe61125
title: About Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a9ba2cca8bc1e470037d734cbea641260b309ebf3d75098b6a1f88c2ccadf23
description: Regrello is a workflow automation platform where you design, run, and track structured business processes. Teams complete tasks by using email, a web form, or the workspace. AI agents can handle specialized tasks automatically.
products:
  - Cross Cloud
release: "264"
---
# About Regrello

Regrello is a workflow automation platform where you design, run, and track structured business processes. Teams complete tasks by using email, a web form, or the workspace. AI agents can handle specialized tasks automatically.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d26341e34">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d26341e34 ">
              <p>This feature is a workspace that’s external to your Salesforce org and requires
                a Regrello license. </p>
              <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
                executive.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)

Note Regrello is the new name for the product previously known as Agentforce Supply Chain. As we work on updates, you can possibly see references to both Agentforce Operations and Agentforce Supply Chain.

## What Regrello Does

With Regrello, you can model a business process as a blueprint, a reusable template made up of stages, tasks, and fields. When you run a blueprint, it creates a workflow: a live, tracked instance of that process with its own data, assignees, and timeline.

You assign each task in a workflow to a person, a team, a role, or an AI agent. Assignees receive notifications when their task becomes active and can complete it directly from the notification email, a web form, or the workspace. Fields collect information from assignees and pass it forward to subsequent tasks automatically.

Because Regrello is an external workspace separate from your Salesforce org, access to it is invite-only. Only users with a role that includes workspace invite access can add new users.

For example, you can use Regrello to standardize employee onboarding. The blueprint defines the stages, such as offer, provisioning, and first-day setup, and the tasks within each stage, such as collecting signed documents or assigning equipment. Each new hire starts a separate workflow from that same blueprint, so every onboarding follows the same steps while tracking its own people, dates, and documents.

## Who Uses Regrello

Workspace admins

Configure the workspace, manage users and roles, connect data sources and integrations, and control access to blueprints and workflows.

Blueprint builders

Design and publish blueprints that define the process structure: stages, tasks, fields, assignees, start conditions, and AI agent configuration.

Workflow runners

Start workflows from published blueprints, monitor progress, and manage running workflows by reassigning tasks, tracking status, and resolving problems.

Task assignees

Complete assigned tasks by filling in fields, uploading documents, approving or rejecting work, and passing results to the next step. Assignees can complete tasks by email or web form without logging in to the workspace.

## Key Capabilities

- Blueprints and workflows: Design a process one time as a blueprint, then run it as many times as needed. Each run is an independent workflow with its own data and timeline.
- Stages and tasks: Structure work into phases with stages. Tasks within each stage activate based on configurable start conditions.
- Fields and forms: Collect structured data from assignees by using fields. Field types include: text, number, date, document, signature, and others. Field values flow forward to subsequent tasks automatically.
- AI agents: Assign tasks to AI agents for repeatable, rules-driven work such as document review, data lookup, calculations, and compliance checks. AI agents create and follow a plan with each workflow run, and return consistent outputs.
- Email and web form completion: Users can complete tasks without logging in, reducing the number of external collaborators to onboard, such as vendors or partners.
- Variants and linked workflows: Create blueprint variants to handle different scenarios, or link blueprints together to chain processes across teams.
- Tracking and visibility: Monitor all running workflows from the Home page. Filter by status, assignee, due date, tags, and other fields.

## Learn More

New to Regrello? For a guided walkthrough of the key concepts and how to set up your workspace for the first time, see [Get Started with Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_get_started.htm&release=264.0.0&type=5 "Regrello automates structured business processes by using blueprints, workflows, and AI agents. Learn the concepts and set up your workspace for the first time.").

For an overview of how blueprints, workflows, stages, tasks, and fields relate to each other, see [How Blueprints, Workflows, and Tasks Connect in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_workflows_tasks.htm&release=264.0.0&type=5 "In Regrello, blueprints, workflows, stages, tasks, and fields each play a specific role and work together in a clear hierarchy to automate business processes. Understanding how they connect helps you plan your processes before you start building blueprints and running workflows.").

To set up your workspace for the first time, see [Set Up Your Workspace in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_set_up_workspace.htm&release=264.0.0&type=5 "After you get access to your workspace, complete these setup steps to prepare Regrello for your team. Configure settings, add users, build a blueprint, and start your first workflow.").

#### See Also

- [Get Started with Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_get_started.htm&release=264.0.0&type=5 "Regrello automates structured business processes by using blueprints, workflows, and AI agents. Learn the concepts and set up your workspace for the first time.")