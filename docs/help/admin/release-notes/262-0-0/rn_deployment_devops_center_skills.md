---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bb445890a279cb00ac874958b1dd6f872f34e39683c79728f726f19cb85277b
title: Automate DevOps Center Workflows with Reusable AI Skills
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_deployment_devops_center_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_deployment_devops_center_skills.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8e9acafdef39179f035f0115cb17d4461353bf8f3b52b5630b5a0ff4cab0870
description: Use DevOps Center skills to help AI coding tools set up pipelines, manage work items, and promote changes based on your team's standards. Each skill runs the required Git and Salesforce CLI commands, so you can skip describing every step or command. Use the skills in conversational interfaces, IDEs, and headless environments to automate release workflows from end-to-end.
products:
  - Cross Cloud
release: "262"
---
# Automate DevOps Center Workflows with Reusable AI Skills

Use DevOps Center skills to help AI coding tools set up pipelines, manage work items, and promote changes based on your team's standards. Each skill runs the required Git and Salesforce CLI commands, so you can skip describing every step or command. Use the skills in conversational interfaces, IDEs, and headless environments to automate release workflows from end-to-end.

**Where:** This change applies to Lightning Experience in Professional (API access required), Enterprise, Performance, Unlimited, and Developer Editions. DevOps Center skills aren't available in Government Cloud Plus or EU Operating Zone.

**When:** This change is available starting July 26, 2026.

**Who:** DevOps Center skills are available to all users. To run a specific skill, users need the permissions required for the DevOps Center operations that the skill performs.

**Why:** DevOps Center skills provide reusable instructions for common DevOps Center tasks.

- **dx-devops-pipeline-manage**: Create and configure pipelines, stages, environments, projects, and source control repository connections. Activate or deactivate a pipeline.
- **dx-devops-work-item-manage**: List, create, and update work items. Commit changes, update statuses, and create a review.
- **dx-devops-promote**: Validate promotion prerequisites, prepare or combine work items, promote work items or stages, and complete deployments.

**How:** Get the skills, setup instructions, and usage examples from the open-source [Salesforce Skills Library](https://github.com/forcedotcom/sf-skills) on GitHub. Before you run a skill, use Salesforce CLI to authenticate to the target DevOps Center org. Then ask your AI coding tool to create work items, check out branches, run test suites, or promote changes.

#### See Also

- [_Salesforce Help:_ Next Generation DevOps Center](https://help.salesforce.com/s/articleView?id=platform.next_generation_devops_center.htm&type=5&language=en_US)