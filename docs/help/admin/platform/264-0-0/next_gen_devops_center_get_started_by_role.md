---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 207611e8a3036a729167c0189d9e9e01ca9b0938b598b8506068264053ae8782
title: Get Started with Lifecycle Center by Role
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/next_gen_devops_center_get_started_by_role.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_get_started_by_role.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65147063555ae6cb720862a3b175801929890a87fc1d9f3fcce2698747aec7e3
description: "Lifecycle Center (formerly next-generation DevOps Center) supports four roles: admins, development team members, testing managers, and deployment managers. These roles collectively manage projects, code commits, quality gate rules, and pipeline promotions."
products:
  - Salesforce Platform
release: "264"
---
# Get Started with Lifecycle Center by Role

Lifecycle Center (formerly next-generation DevOps Center) supports four roles: admins, development team members, testing managers, and deployment managers. These roles collectively manage projects, code commits, quality gate rules, and pipeline promotions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren't part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

Each role has distinct responsibilities, required permissions, and tasks. Many teams have users who perform multiple roles. Lifecycle Center admins can assign multiple permission sets to the same user.

## Lifecycle Center Admin

Role: Configure and maintain Lifecycle Center, manage team access, and create projects and pipelines.

You're an admin if: You have the Lifecycle Center Admin permission set and set up Lifecycle Center for your organization.

Get started:

- [Plan Your Lifecycle Center Setup](https://help.salesforce.com/s/articleView?id=platform.devops_center_plan_setup.htm&release=264.0.0&type=5 "Before you configure Lifecycle Center, plan how your team works and what your release process looks like. The decisions you make during setup, such as how many pipeline stages to create, which environments to connect, and which source control provider to use, shape how effectively Lifecycle Center works for your organization."): Planning considerations and prerequisites.
- [Set Up Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_setup.htm&release=264.0.0&type=5 "Configure Lifecycle Center (formerly next-generation DevOps Center) to manage your release management lifecycle. Review the prerequisites, access the feature, manage users, and set up your projects and pipelines."): Step-by-step setup process.

Common tasks:

- Manage projects, teams, and pipelines.
- Connect and replace sandboxes.
- Handle sandbox refreshes.

## Development Team Member

Role: Create changes in development environments, commit to source control, and respond to pull request feedback.

You're a development team member if: You have the Lifecycle Center User permission set and Customize Application permission in development environments. This role includes both declarative users who build with clicks and programmatic developers who write code.

Get started:

- [Get Started as a Team Member](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_team_member_get_started.htm&release=264.0.0&type=5 "After your team manager or Lifecycle Center Admin sets up Lifecycle Center, they notify you when the Lifecycle Center org is ready. As part of the setup process, they create one or more projects, pipelines, and work items. They also add each team member’s source-tracked development environment."): Complete walkthrough from first change to commit.
- [Work Outside the Lifecycle Center UI](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_outside_ui.htm&release=264.0.0&type=5 "Use your preferred local development tools to work on Lifecycle Center work items and commit changes directly to source control. After merging your changes, complete the promotion in Lifecycle Center."): Use developer tools of your choice.

Common tasks:

- Sync changes from other team members.
- View and commit changes.
- Add metadata and configuration data to work items.
- Approve pull requests and respond to feedback.

## Testing Manager

Role: Define testing strategy, configure test providers, add test suites, define quality gate rules, run on-demand testing, and view test results.

You're a testing manager if: You have the Lifecycle Center Testing Manager permission set and are responsible for setting up Lifecycle Center Testing based on your project's testing requirements.

Get started:

- [Set Up Lifecycle Center Testing](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_setup.htm&release=264.0.0&type=5 "Configure Lifecycle Center Testing to enforce quality at every stage of your pipeline, from the first review to the final promotion into production."): Configure test providers and assign test suites to pipeline stages.

Common tasks:

- Configure test providers (Apex Unit Testing, Code Analyzer v5, Flow Tests, partner solutions).
- Assign test suites to pipeline stages.
- Define quality gate rules (minimum pass percentages, severity thresholds, essential test requirements).
- Analyze test execution results when test cases fail.
- Troubleshoot and rerun failed tests manually when automated execution needs verification.

## Deployment Manager

Role: Coordinate releases, promote changes through pipeline stages, and resolve deployment issues.

You're a deployment manager if: You have the Lifecycle Center Deployment Manager permission set and access to all pipeline environments.

Get started:

- [Get Started as a Deployment Manager](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_deployment_manager_quick_start.htm&release=264.0.0&type=5 "Promote approved work items through your pipeline stages from development to production. Coordinate releases, review test results, and ensure quality changes reach production safely. You don't require a developer background for this role."): Your first promotion walkthrough.
- [Promote Work Items](https://help.salesforce.com/s/articleView?id=platform.devops_center_promote_work_items.htm&release=264.0.0&type=5 "Move your work items through a predefined sequence of pipeline stages, guiding them from development to production. "): Step-by-step promotion process.

Common tasks:

- Resolve merge conflicts.
- Handle external merges.
- Manage stalled promotions.
- Troubleshoot deployment failures.
- View test results and run on-demand testing.

## How Roles Work Together

Lifecycle Center integrates source control with continuous delivery through a pipeline workflow.

- Admins set up Lifecycle Center and create projects.
- Testing managers set up test providers, assign test suites to each pipeline stage, and define quality gate rules.
- Declarative users and programmatic developers make changes in development environments and commit to source control.
- Team members review and approve changes through pull requests.
- Lifecycle Center automatically runs the configured tests to validate changes.
- Deployment managers promote approved changes through pipeline stages to production.