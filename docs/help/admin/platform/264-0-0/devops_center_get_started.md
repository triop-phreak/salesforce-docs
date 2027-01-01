---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86495f8cb4d6e16690a3499b7668c3a1eb9fb04bae0de1973e1ace27060bdfe0
title: DevOps Center (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_get_started.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_get_started.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3aaca4fd3c266b3ade86a44f79614cfe0cc505fba0b0d7bcba19cfe758bd48b
description: After your team manager or Salesforce admin has installed and configured DevOps Center, you’ll be notified that the DevOps Center org is ready for you to log in. As part of the setup process, they created one or more projects, source control project repositories, and work items associated with each project. They also added each team member’s source-tracked development environment.
products:
  - Salesforce Platform
release: "264"
---
# DevOps Center (Managed Package)

After your team manager or Salesforce admin has installed and configured DevOps Center, you’ll be notified that the DevOps Center org is ready for you to log in. As part of the setup process, they created one or more projects, source control project repositories, and work items associated with each project. They also added each team member’s source-tracked development environment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note This article provides information about the DevOps Center managed package. Starting in April 2026, Salesforce offers Lifecycle Center. For information about the new version, see [Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.next_generation_devops_center.htm&release=264.0.0&type=5 "Lifecycle Center (formerly next-generation DevOps Center) brings modern DevOps best practices to your team with an AI-powered, click-based user interface (UI). Built on the principles of DevOps Center (Managed Package), Lifecycle Center serves as a central development hub where your team can collaborate—with built-in governance that keeps coding agents and users safe and compliant.").

## DevOps Center Projects

A project is your team’s central arena for work. The purpose of a project is to help you and your team collaborate and manage changes being developed for a particular application. A project encapsulates definitions and configurations of the many different things that managing a set of changes requires, including:

- Work items that define the changes to be made
- A pointer to the source control repository that stores changes made for the project
- Which development environments are used to make changes (source-tracked Developer sandbox, Developer Pro sandbox, or scratch org)
- Environments used for pipeline stages, for example, integration, UAT, and staging
- A pipeline that defines how changes are deployed as they move from development to production

## Basic Development Workflow

- [Get ready to use a source control system](https://help.salesforce.com/s/articleView?id=platform.devops_center_source_control_account.htm&release=264.0.0&type=5 "DevOps Center requires that you use it with a source control system. You can create a new account or use an existing account. Right now, we support GitHub and Bitbucket (beta).").
- [Open DevOps Center and select a project](https://help.salesforce.com/s/articleView?id=platform.devops_center_open.htm&release=264.0.0&type=5 "Are you ready to begin work? Log in to the DevOps center org, launch DevOps Center, and then select a project.").
- [Start on a work item](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_open.htm&release=264.0.0&type=5 "When you open a project for the first time, it's likely to contain several work items that your release manager created when configuring DevOps Center. You and other team members can create additional work items as the project progresses.").
- [Pull changes from the development environment, or make changes outside of DevOps Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_changes_tab.htm&release=264.0.0&type=5 "The work item Changes tab is where you can see the changes you made in the development environment. As you make changes in the development environment, the source-tracking feature keeps a record of the component files that have been added, deleted, or changed.").
- [Commit changes to the project repository](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_commit_changes.htm&release=264.0.0&type=5 "After you decide which changes to include for the work item, commit the changes to the project’s source control repository. When you commit changes, they’re stored in the repository branch that was created when the work item moved to the In Progress stage.").
- [Share your changes for team members to review](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_review.htm&release=264.0.0&type=5 "When changes for an In Progress work item are committed and ready to share with reviewers, creating a review opens a change request, also called a pull request.").
- [Indicate work items are ready to promote](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_ready_to_promote.htm&release=264.0.0&type=5 "After the work item is reviewed, a team member approves the work item to be ready to promote. Work items aren’t available for promotion through the pipeline until they are in the Ready to Promote status.").
- [Promote work items through the pipeline](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_items_promote.htm&release=264.0.0&type=5 "You promote work items through a pipeline, which defines the sequence of stages that work items progress as they go through the release lifecycle from development to production (or some other final stage). You can have any number of pipeline stages. Your team manager built the pipeline when configuring DevOps Center.").

- **[Get Ready to Use a Source Control System](https://help.salesforce.com/s/articleView?id=platform.devops_center_source_control_account.htm&release=264.0.0&type=5)**  
    DevOps Center requires that you use it with a source control system. You can create a new account or use an existing account. Right now, we support GitHub and Bitbucket (beta).
- **[Open DevOps Center and Select a Project](https://help.salesforce.com/s/articleView?id=platform.devops_center_open.htm&release=264.0.0&type=5)**  
    Are you ready to begin work? Log in to the DevOps center org, launch DevOps Center, and then select a project.
- **[Work Item Management](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_management.htm&release=264.0.0&type=5)**  
    A team uses work items to track the progress of changes created to achieve a specific objective or task. These tasks can include enabling a user story, creating a feature, or addressing a bug. Managing releases through work items makes it easier to track the progress of the overall release and identify areas of concern.
- **[What Happens When a Sandbox Is Refreshed](https://help.salesforce.com/s/articleView?id=platform.devops_center_sandbox_refresh.htm&release=264.0.0&type=5)**  
    Refreshing a sandbox creates a new copy of the sandbox based on the production or sandbox org you copy it from.
- **[Determine Which Changes to Include for the Work Item](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_changes_tab.htm&release=264.0.0&type=5)**  
    The work item Changes tab is where you can see the changes you made in the development environment. As you make changes in the development environment, the source-tracking feature keeps a record of the component files that have been added, deleted, or changed.
- **[Commit Changes to the Source Control Repository](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_commit_changes.htm&release=264.0.0&type=5)**  
    After you decide which changes to include for the work item, commit the changes to the project’s source control repository. When you commit changes, they’re stored in the repository branch that was created when the work item moved to the In Progress stage.
- **[View Work Item Events in Activity History](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_activity_history.htm&release=264.0.0&type=5)**  
    You can view the Activity History for each work item, which provides a comprehensive history of all key events, including promotions, commits, work item status changes, warnings, and errors (failures). This historical view enables you to maintain and view a record of events and associated details for auditing, troubleshooting, and general visibility purposes.
- **[Synchronize Your Development Environment](https://help.salesforce.com/s/articleView?id=platform.devops_center_dev_environment_sync.htm&release=264.0.0&type=5)**  
    If you’re working on a team with multiple developers, it’s likely that your dev environment is going to become out of sync with the source control repository. DevOps Center tracks the differences between each development environment and the first pipeline stage’s branch.
- **[Review Changes with Team Members](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_review.htm&release=264.0.0&type=5)**  
    When changes for an In Progress work item are committed and ready to share with reviewers, creating a review opens a change request, also called a pull request.
- **[Indicate That Work Items Are Ready to Promote](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_ready_to_promote.htm&release=264.0.0&type=5)**  
    After the work item is reviewed, a team member approves the work item to be ready to promote. Work items aren’t available for promotion through the pipeline until they are in the Ready to Promote status.
- **[External Change Requests and Merges](https://help.salesforce.com/s/articleView?id=platform.devops_center_external_merges.htm&release=264.0.0&type=5)**  
    You can create a change request and merge your changes directly in the source control system, which is the first half of the promotion process. You can complete the promotion by deploying all externally merged changes to the pipeline stage’s associated environment within DevOps Center or by using Salesforce CLI.
- **[Promote Work Items Through Your Pipeline](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_items_promote.htm&release=264.0.0&type=5)**  
    You promote work items through a pipeline, which defines the sequence of stages that work items progress as they go through the release lifecycle from development to production (or some other final stage). You can have any number of pipeline stages. Your team manager built the pipeline when configuring DevOps Center.
- **[Combine Work Items in DevOps Center (Managed Package)](https://help.salesforce.com/s/articleView?id=platform.devops_center_promotion_combine_work_items.htm&release=264.0.0&type=5)**  
    Prevent potential conflicts during the promotion process by combining work items that share metadata components. In some cases, the source control repository doesn’t know how to reconcile the changes to the same metadata component. Sometimes the promotion is blocked based on a dependency with a shared component. But have no fear, DevOps Center detects the shared components and provides you with a way to promote your changes through the release pipeline with confidence.
- **[View Pipeline Events in Activity History](https://help.salesforce.com/s/articleView?id=platform.devops_center_pipeline_activity_history.htm&release=264.0.0&type=5)**  
    DevOps Center provides a comprehensive history of all key pipeline events, including promotions, synchronizations, and errors (failures). You can use these events and their associated details for auditing, troubleshooting, and general visibility purposes.
- **[Update the Project’s Source API Version Each Salesforce Release](https://help.salesforce.com/s/articleView?id=platform.devops_center_sourceapi_version.htm&release=264.0.0&type=5)**  
    Because projects in DevOps Center require a source control repository that uses the Salesforce DX project structure, each DevOps Center project contains a configuration file, sfdx-project.json. During each Salesforce release cycle, make a plan to update the source API version to avoid metadata type version mismatch errors when moving changes through your release pipeline.
- **[Merge Conflict Resolution with DevOps Center MCP Tools (Managed Package)](https://help.salesforce.com/s/articleView?id=platform.devops_center_mcp_intro.htm&release=264.0.0&type=5)**  
    The DevOps Center Model Context Protocol (MCP) tools in Salesforce DX MCP Server are a set of capabilities that simplify and accelerate the resolution of merge conflicts. The MCP server uses large language models (LLMs) to analyze conflicts, translate them into natural language explanations, and suggest solutions, so you can use natural language prompts instead of commands. Access these tools through Agentforce Vibes in your Integrated Development Environment (IDE).
- **[Improve Release Quality with DevOps Testing](https://help.salesforce.com/s/articleView?id=platform.devops_testing_improve_release_quality_with_devops_testing.htm&release=264.0.0&type=5)**  
    DevOps Testing extends the capabilities of DevOps Center by bringing AI-powered testing and quality control into your DevOps pipeline. Integrate DevOps Testing with testing tools, set quality gates, and run test suites to thoroughly test changes as they move through the DevOps pipeline. This reduces production issues and ensures higher-quality releases.