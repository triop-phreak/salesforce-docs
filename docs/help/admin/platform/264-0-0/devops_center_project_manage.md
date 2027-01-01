---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09866743fd058319e6773ef33467adef66afd51f3c77033e388a2b88ec05814b
title: Manage DevOps Center Projects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_project_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_project_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2407834229e0f1516880f3e1ea5871cd0b1f9af58d3c8b1996edbae7d64f575
description: Your team’s central arena for work in DevOps Center is the project. The purpose of a project is to help you and your team manage changes being developed for a particular application.
products:
  - Salesforce Platform
release: "264"
---
# Manage DevOps Center Projects

Your team’s central arena for work in DevOps Center is the project. The purpose of a project is to help you and your team manage changes being developed for a particular application.

A project encapsulates definitions and configurations of the many different things that managing a set of changes requires, including:

- Work items that define the changes to be made
- A pointer to the source control repository that stores changes made for the project
- Which work environments are used to make changes
- Environments used for pipelines stages, for example, integration, UAT, and staging
- A pipeline that defines how changes are deployed as they move from development to production

Projects in DevOps Center require a source control repository that uses the [Salesforce DX project structure](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_source_file_format.htm). The repository is used to store project changes. You can use the same source control repository across projects. However, use unique branches for pipeline stages across DevOps Center projects, except for the release branch (often called main), when building the release pipeline.

- **[Create a GitHub Project](https://help.salesforce.com/s/articleView?id=platform.devops_center_create_projects.htm&release=264.0.0&type=5)**  
    Create a GitHub project to help you and your team manage changes for a particular application or customization.
- **[Create a Bitbucket Project (Beta)](https://help.salesforce.com/s/articleView?id=platform.devops_center_bitbucket_create_project.htm&release=264.0.0&type=5)**  
    After you connect the Bitbucket repository in DevOps Center, create the DevOps Center project associated with this source code repository to help you and your team manage changes for a particular application or customization.
- **[Update Project Details](https://help.salesforce.com/s/articleView?id=platform.devops_center_project_update.htm&release=264.0.0&type=5)**  
    Update project details for a DevOps Center project. You can change the name and description for a project after you define the release environment.
- **[Hide a Project](https://help.salesforce.com/s/articleView?id=platform.devops_center_project_hide.htm&release=264.0.0&type=5)**  
    Hide a DevOps Center project so that it doesn’t show up on the Project page. The project still exists but is removed from the Projects list.