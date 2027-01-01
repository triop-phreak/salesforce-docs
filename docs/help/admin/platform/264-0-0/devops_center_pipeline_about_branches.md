---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f79604c3224bb69df87d10180d6998787363cd6bffe3749c1c6b70ed7eb1f22
title: Best Practices When Naming Branches
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_pipeline_about_branches.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_pipeline_about_branches.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6191520943ab6c5705fe7314af8999f55e8a35910d61179046efaeb696d8fa4
description: Each pipeline stage has an associated branch in the source control repository, which contains the changes associated with your team’s work items. When building your pipeline, you can specify either an existing branch in the repository, or allow DevOps Center to create one for you. If you allow DevOps Center to create it for you, indicate a unique alphanumeric string.
products:
  - Salesforce Platform
release: "264"
---
# Best Practices When Naming Branches

Each pipeline stage has an associated branch in the source control repository, which contains the changes associated with your team’s work items. When building your pipeline, you can specify either an existing branch in the repository, or allow DevOps Center to create one for you. If you allow DevOps Center to create it for you, indicate a unique alphanumeric string.

We also recommend that branch names use:

- All lowercase letters
- 60 characters or fewer
- Hyphens or underscores as separators (no spaces)
- Both letters and numbers, but not all numbers

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/images/icon_important.png)

Important If you share branches across projects you can experience unexpected behavior particularly if changes are made to the branches outside of DevOps Center.

A branch must be sourced from the next stage’s branch (right to left). For example, let’s use our template pipeline structure to clarify what we mean. If your release environment’s branch is main, the branch for the pipeline stage to the left of it, `staging`, must be created from `main`. The branch for the pipeline stage to the left of Staging, called `uat`, must be created from the `staging`.

We handle this process for you if DevOps Center creates the branch. In this example, we’re creating a new branch for Staging from main. You provide a unique branch name, for example, `crm-staging`.

![Branch Settings dialog.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/devops_center_setup/images/pipeline-branch-settings.png)