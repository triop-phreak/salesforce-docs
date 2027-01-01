---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8aeecc25f6d05c0529b8027ec438b98aa0d278a60bf7ced4764d803a05e08af
title: Govern, Manage, and Release Changes with Lifecycle Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c67afae044793e5a302f1ec135fa35edb3031196d587b18d41b5d5e838b629d6
description: Salesforce Lifecycle Center (formerly next-generation DevOps Center) brings change and release management, governance, analytics, and agentic development together in one place. Admins, developers, release managers, and AI agents collaborate from a common source of truth, apply DevOps best practices, and deliver changes through a repeatable, scalable, and governed process.
products:
  - Salesforce Platform
release: "264"
---
# Govern, Manage, and Release Changes with Lifecycle Center

Salesforce Lifecycle Center (formerly next-generation DevOps Center) brings change and release management, governance, analytics, and agentic development together in one place. Admins, developers, release managers, and AI agents collaborate from a common source of truth, apply DevOps best practices, and deliver changes through a repeatable, scalable, and governed process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details. DevOps Center (Managed Package) is available in Government Cloud Plus as interoperable; turning it on can send data outside the authorization boundary.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren’t part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note Beginning October 2026, DevOps Center is changing its name to Lifecycle Center. During this transition, you may see references to DevOps Center, Next Generation DevOps Center, DevOps Project, and DevOps Pipeline. You can expect to see the previous name in a few places as we continue to update.

## Collaborate Across Low-Code and Pro-Code Development

Lifecycle Center supports cross-functional teams with different responsibilities and development approaches. Admins, low-code and pro-code developers, release managers, quality assurance specialists, and other business stakeholders collaborate in a shared change and release management workflow.

Team members can use declarative builders, write code in Salesforce Extensions for VS Code or Agentforce Vibes IDE, or use Salesforce CLI. Lifecycle Center provides visibility into changes regardless of the tools that each team member uses.

Manage releases from the Lifecycle Center point-and-click interface, directly from the source control system, or with both. Lifecycle Center manages source control branches so that developers and builders can focus on development tasks.

Lifecycle Center captures configuration and code changes in a source control system, providing a single source of truth throughout the release process. Use Lifecycle Center as an alternative to change sets.

Check out this video, which explains how to manage and release changes in Salesforce using sandboxes and Lifecycle Center.

## Choose Your Version

Lifecycle Center and DevOps Center (Managed Package) are the two versions of Salesforce's change and release management solution. While core features remain the same, Lifecycle Center is built on the Salesforce Platform and provides AI-powered assistance and governance for users and coding agents.

## Lifecycle Center

Lifecycle Center is built on the Salesforce Platform and includes AI-powered capabilities, governance, and an extensible UI. It delivers significant improvements over the current DevOps Center (Managed Package). If you're new to Lifecycle Center, start with Lifecycle Center. See [Set Up Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_setup.htm&release=264.0.0&type=5 "Configure Lifecycle Center (formerly next-generation DevOps Center) to manage your release management lifecycle. Review the prerequisites, access the feature, manage users, and set up your projects and pipelines.").

Lifecycle Center Testing is available by default, giving you automated quality enforcement at every pipeline stage, from the first review to the final promotion. From the **Tests** tab in your pipeline view, configure test providers, assign test suites, and set up quality gates. See [Testing in Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.next_generation_devops_center.htm&release=264.0.0&type=5).

Use Lifecycle Center Governance to define policies that guide both developers and coding agents. Governance applies these policies across your AI tools and pipelines so that user and agent actions align with your company’s security and compliance standards. See [Get Started with Lifecycle Center Governance (Beta)](https://help.salesforce.com/s/articleView?id=platform.devops_center_governance_overview.htm&release=264.0.0&type=5 "Lifecycle Center Governance helps you maintain control and compliance across agentic development in your organization. It automatically enforces security and compliance policies, monitors coding agent activity in real time, and prevents violations before they reach your environment.").

## Already Using DevOps Center (Managed Package)?

If you've set up DevOps Center using the managed package, you can continue using it. However, we recommend that you explore Lifecycle Center to take advantage of AI-powered assistance and the improved user experience. See [Salesforce Help: Install and Configure DevOps Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup.htm&type=5&language=en_US) for details.

Ready to migrate from a managed package to Lifecycle Center? See [DevOps Center Managed Package Migration](https://help.salesforce.com/s/articleView?id=platform.devops_center_managed_package_migration.htm&release=264.0.0&type=5 "Move your DevOps Center (Managed Package) projects into Lifecycle Center. Migration includes your projects, pipelines, environments, and eligible work items so your team can continue to release changes in the new experience.").

## Provide General Feedback

To provide general feedback, request product enhancements, start discussions with other DevOps Center users or the product team, and share best practices, use the [DevOps Center Trailblazer group](https://trailhead.salesforce.com/en/trailblazer-community/groups/0F94S000000Guyg).

- **[Get Started with Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_get_started.htm&release=264.0.0&type=5)**  
    Lifecycle Center brings modern application lifecycle management and release management to your whole team. Because every change is captured in source control, you get a single source of truth for your team’s changes, so admins, developers, and release managers can collaborate. Follow this learning map to set up governed development environments, coordinate work across teams, validate quality, and deploy changes predictably from development to production.
- **[Lifecycle Center Basics](https://help.salesforce.com/s/articleView?id=platform.devops_center_basics_intro.htm&release=264.0.0&type=5)**  
    Lifecycle Center (formerly next-generation DevOps Center) uses concepts that may be new to you—pipeline, branches, work items, and source control. Before setup, understand what these are, how they connect, and how Lifecycle Center handles most of the complexity for you.
- **[DevOps Center Managed Package Migration](https://help.salesforce.com/s/articleView?id=platform.devops_center_managed_package_migration.htm&release=264.0.0&type=5)**  
    Move your DevOps Center (Managed Package) projects into Lifecycle Center. Migration includes your projects, pipelines, environments, and eligible work items so your team can continue to release changes in the new experience.
- **[Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.next_generation_devops_center.htm&release=264.0.0&type=5)**  
    Lifecycle Center (formerly next-generation DevOps Center) brings modern DevOps best practices to your team with an AI-powered, click-based user interface (UI). Built on the principles of DevOps Center (Managed Package), Lifecycle Center serves as a central development hub where your team can collaborate—with built-in governance that keeps coding agents and users safe and compliant.
- **[Evaluate Lifecycle Center in a Non-Production Org](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup_install_nonprod.htm&release=264.0.0&type=5)**  
    Lifecycle Center is available in all orgs from the App Launcher. To evaluate it without affecting your production org, access it from a Developer Edition (DE) org and connect non-production orgs as pipeline environments. Connecting non-production orgs keeps your evaluation separate from live business data.
- **[Plan Your Lifecycle Center Setup](https://help.salesforce.com/s/articleView?id=platform.devops_center_plan_setup.htm&release=264.0.0&type=5)**  
    Before you configure Lifecycle Center, plan how your team works and what your release process looks like. The decisions you make during setup, such as how many pipeline stages to create, which environments to connect, and which source control provider to use, shape how effectively Lifecycle Center works for your organization.
- **[Set Up Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_setup.htm&release=264.0.0&type=5)**  
    Configure Lifecycle Center (formerly next-generation DevOps Center) to manage your release management lifecycle. Review the prerequisites, access the feature, manage users, and set up your projects and pipelines.
- **[Set Up Lifecycle Center Testing](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_setup.htm&release=264.0.0&type=5)**  
    Configure Lifecycle Center Testing to enforce quality at every stage of your pipeline, from the first review to the final promotion into production.
- **[Get Started with Lifecycle Center Governance (Beta)](https://help.salesforce.com/s/articleView?id=platform.devops_center_governance_overview.htm&release=264.0.0&type=5)**  
    Lifecycle Center Governance helps you maintain control and compliance across agentic development in your organization. It automatically enforces security and compliance policies, monitors coding agent activity in real time, and prevents violations before they reach your environment.
- **[Jira Integration with Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_jira_integration.htm&release=264.0.0&type=5)**  
    Connect Jira with Lifecycle Center to import Jira work items and retain planning context throughout development. With Jira integration, your team can reduce duplicate data entry, improve collaboration, and gain visibility into work from planning through deployment.
- **[Get Started as a Team Member in Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_team_member_get_started.htm&release=264.0.0&type=5)**  
    After your team manager or Lifecycle Center Admin sets up Lifecycle Center, they notify you when the Lifecycle Center org is ready. As part of the setup process, they create one or more projects, pipelines, and work items. They also add each team member’s source-tracked development environment.
- **[Keep Your Development Environment in Sync](https://help.salesforce.com/s/articleView?id=platform.devops_center_sync_dev_environment.htm&release=264.0.0&type=5)**  
    Use back sync to update your development environment with the latest changes from the first pipeline stage. Keeping your environment current helps maintain compatibility with your team’s changes and reduce merge conflicts.
- **[DX Inspector](https://help.salesforce.com/s/articleView?id=platform.devops_center_dx_inspector.htm&release=264.0.0&type=5)**  
    Connect your development environment directly to your Lifecycle Center project to manage work items and track changes without leaving your org.
- **[Review Changes with Team Members](https://help.salesforce.com/s/articleView?id=platform.devops_center_review_changes.htm&release=264.0.0&type=5)**  
    After you open a pull request in your source control repository, your team members and collaborators can add comments about the changes.
- **[Get Started as a Deployment Manager in Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_deployment_manager_quick_start.htm&release=264.0.0&type=5)**  
    Promote approved work items through your pipeline stages from development to production. Coordinate releases, review test results, and ensure quality changes reach production safely. You don't require a developer background for this role.
- **[Testing Before Promotion to the Next Stage](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_before_promotion.htm&release=264.0.0&type=5)**  
    Lifecycle Center Testing automatically runs assigned test suites before a work item advances to the next pipeline stage, ensuring only validated changes reach Integration, Staging, and Production.
- **[Promote Changes Through Your Pipeline](https://help.salesforce.com/s/articleView?id=platform.devops_center_promotion_overview.htm&release=264.0.0&type=5)**  
    Promotion moves your changes to the next stage in a Lifecycle Center pipeline. When you promote, Lifecycle Center first merges the changes from the current stage’s source control branch to the next stage’s branch, and then deploys them to the org associated with the next stage.
- **[Version Control System Synchronization](https://help.salesforce.com/s/articleView?id=platform.devops_center_vcs_sync.htm&release=264.0.0&type=5)**  
    Maintain consistency between your pipeline and your source control repository by detecting external changes and merges.
- **[Manage Environments](https://help.salesforce.com/s/articleView?id=platform.devops_center_manage_environments.htm&release=264.0.0&type=5)**  
    Replace or remove environments in Lifecycle Center as your project evolves. Environments are the Salesforce orgs, such as sandboxes, scratch orgs, or production orgs, connected to your Lifecycle Center pipeline. Available operations depend on the environment type and pipeline activation status.
- **[Lifecycle Center Events in Activity History](https://help.salesforce.com/s/articleView?id=platform.devops_center_activity_history.htm&release=264.0.0&type=5)**  
    View a comprehensive timeline of key DevOps events, including commits, promotions, and synchronizations, to audit activity and troubleshoot errors.
- **[Lifecycle Center Analytics](https://help.salesforce.com/s/articleView?id=platform.devops_center_analytics.htm&release=264.0.0&type=5)**  
    Enable the Analytics tab in Lifecycle Center to track and analyze development and productivity metrics. The Analytics tab includes the Agentic Development dashboard, which aggregates Agentforce Vibes activity from the last 30 days and provides analytics about AI-powered code generation, developer productivity, and AI models utilization.
- **[Conflict Detection and Resolution](https://help.salesforce.com/s/articleView?id=platform.devops_center_promotion_conflict_detection.htm&release=264.0.0&type=5)**  
    Conflicts can occur when you’re working with multiple development environments and moving changes between multiple pipeline stages. Conflicts can take different forms, and Lifecycle Center (formerly next-generation DevOps Center) provides functionality to help you identify potential conflicts early and resolve them.
- **[Quick Start: Use Salesforce CLI with Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_cli_quick_start.htm&release=264.0.0&type=5)**  
    Use Salesforce CLI to automate Lifecycle Center tasks from the command line. In this quick start, you create and activate a pipeline, manage a work item, and promote changes to the next pipeline stage.
- **[Lifecycle Center MCP Tools and Skills](https://help.salesforce.com/s/articleView?id=platform.devops_center_mcp_tools.htm&release=264.0.0&type=5)**  
    Accelerate your DevOps application lifecycle with Lifecycle Center MCP tools and skills. Use natural-language prompts in your IDE to interact with Lifecycle Center, or use skills to automate release workflows. MCP tools and skills simplify and standardize Lifecycle Center workflows.
- **[Troubleshoot Errors](https://help.salesforce.com/s/articleView?id=platform.devops_center_troubleshooting.htm&release=264.0.0&type=5)**  
    Here are some tips if you encounter issues while using DevOps Center. If needed, get help from your team manager or Salesforce admin to resolve these issues.

#### See Also

- [_Salesforce Help_: Install and Configure DevOps Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup.htm&type=5&language=en_US)
- [_DevOps Center Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.devops_center_dev.meta/devops_center_dev/devops_center_dev_overview.htm)
- [_Salesforce Help_: Assign the DevOps Center Permission Sets](https://help.salesforce.com/s/articleView?id=platform.devops_center_assign_permsets.htm&type=5&language=en_US)