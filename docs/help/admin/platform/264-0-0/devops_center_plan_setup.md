---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf357d1e2de02fa564b8bd1640a900132026d98f6160bdfd7f2f8b7f4b11b32d
title: Plan Your Lifecycle Center Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_plan_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_plan_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 330ef1e6b8fca683704130e8c0fa1cce373f8d9038a3b2498803f846fd80f08e
description: Before you configure Lifecycle Center, plan how your team works and what your release process looks like. The decisions you make during setup, such as how many pipeline stages to create, which environments to connect, and which source control provider to use, shape how effectively Lifecycle Center works for your organization.
products:
  - Salesforce Platform
release: "264"
---
# Plan Your Lifecycle Center Setup

Before you configure Lifecycle Center, plan how your team works and what your release process looks like. The decisions you make during setup, such as how many pipeline stages to create, which environments to connect, and which source control provider to use, shape how effectively Lifecycle Center works for your organization.

## Considerations to Set Up Lifecycle Center

Review requirements before setup. See [Considerations to Set Up Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_setup_considerations.htm&release=264.0.0&type=5 "Review these considerations before you set up Lifecycle Center.").

## Evaluate Lifecycle Center in a Non-Production Org

You can evaluate Lifecycle Center in Developer Edition orgs, source-tracked Developer, Developer Pro sandboxes, or scratch orgs instead of production. See [Evaluate DevOps Center in a Non-Production Org](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup_install_nonprod.htm&language=en_US).

## Identify and Manage Environments

Identify and prepare the orgs that you want to use for the pipeline (dev, pipeline stages, release).

- Create required source-tracked Developer or Developer Pro sandboxes.
- Create sandboxes (as needed) for pipeline stages, for example, integration, user acceptance testing, and staging.
- Get the login credentials for all environments, including the release environment, such as production.
- Add team members as users to each environment that they require access to.

See [Lifecycle Center Environments](https://help.salesforce.com/s/articleView?id=platform.devops_center_environments_overview.htm&release=264.0.0&type=5 "Environments are the Salesforce orgs, such as sandboxes, scratch orgs, or production orgs, connected to your Lifecycle Center pipeline. Lifecycle Center uses different environment types for development, pipeline stages, and release.").

## Plan Your Project Strategy

Decide whether your team needs one project or multiple projects. Your project strategy affects visibility, release governance, source control structure, and how teams manage metadata and data dependencies. See [Lifecycle Center Project Best Practices](https://help.salesforce.com/s/articleView?id=platform.devops_center_project_best_practices.htm&release=264.0.0&type=5 "Follow these best practices to plan your Lifecycle Center project. Project is a centralized workspace to manage and deploy a distinct collection of related work items.").

## Plan Your Pipeline

A pipeline is the sequence of stages work items move through. Each stage has an environment and a branch. Plan how many stages you need and how branches are named. See [Plan Your Pipeline](https://help.salesforce.com/s/articleView?id=platform.devops_center_pipeline_plan.htm&language=en_US).

## Decide Your Source Control Provider

Lifecycle Center requires a source control provider to store and manage your team’s changes. Before you set up Lifecycle Center, decide which provider your organization uses.

Lifecycle Center supports GitHub and Bitbucket. Both providers offer the features that Lifecycle Center requires. If your organization already uses a source control provider, use that. We recommend using a single source control provider to maintain a unified source of truth for your team.

If your organization doesn’t currently use a source control, review and read the provider documentation to confirm it meets your requirements.

- **[Considerations to Set Up Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_setup_considerations.htm&release=264.0.0&type=5)**  
    Review these considerations before you set up Lifecycle Center.
- **[Lifecycle Center Project Best Practices](https://help.salesforce.com/s/articleView?id=platform.devops_center_project_best_practices.htm&release=264.0.0&type=5)**  
    Follow these best practices to plan your Lifecycle Center project. Project is a centralized workspace to manage and deploy a distinct collection of related work items.
- **[Lifecycle Center Environments](https://help.salesforce.com/s/articleView?id=platform.devops_center_environments_overview.htm&release=264.0.0&type=5)**  
    Environments are the Salesforce orgs, such as sandboxes, scratch orgs, or production orgs, connected to your Lifecycle Center pipeline. Lifecycle Center uses different environment types for development, pipeline stages, and release.
- **[Are You Sharing a Development Environment?](https://help.salesforce.com/s/articleView?id=platform.devops_center_dev_environment_sharing.htm&release=264.0.0&type=5)**  
    Changes are associated in Lifecycle Center with the development environment within a project. Therefore, we recommend that all developers have their own development environment. A single development environment can be connected to multiple work items.

#### See Also

- [_GitHub documentation_: About GitHub and Git](https://docs.github.com/en/get-started/start-your-journey/about-github-and-git)
- [_Bitbucket documentation_: Set up and work on repositories in Bitbucket Cloud](https://support.atlassian.com/bitbucket-cloud/docs/set-up-and-work-on-repositories-in-bitbucket-cloud/)