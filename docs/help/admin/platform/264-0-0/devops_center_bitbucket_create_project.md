---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a001a67a5032a0f5803e5bf45f89a245450a83bfa5eb320b3734cbbb9e1d3fd9
title: Create a Bitbucket Project (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_bitbucket_create_project.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_bitbucket_create_project.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4ae4ddb7e0101a1c1b4217a1a4a57a88306af4b7f24916e677eb0499768c1e6
description: After you connect the Bitbucket repository in DevOps Center, create the DevOps Center project associated with this source code repository to help you and your team manage changes for a particular application or customization.
products:
  - Salesforce Platform
release: "264"
---
# Create a Bitbucket Project (Beta)

After you connect the Bitbucket repository in DevOps Center, create the DevOps Center project associated with this source code repository to help you and your team manage changes for a particular application or customization.

Before you continue, complete the steps in [Set Up DevOps Center for Bitbucket (Beta)](https://help.salesforce.com/s/articleView?id=platform.devops_center_configure_bitbucket.htm&release=264.0.0&type=5 "Set up DevOps Center to use a Bitbucket source control repository. Currently, we support only Bitbucket Cloud.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/images/icon_note.png)

Note This topic is for DevOps Center (Managed Package). If you use Lifecycle Center, see [Create a Lifecycle Center Project](https://help.salesforce.com/s/articleView?id=platform.devops_center_create_project.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/images/icon_note.png)

Note DevOps Center Bitbucket support is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot or beta service is at the Customer's sole discretion.

As part of our extensibility initiatives, we’re transforming our user interface, where DevOps Center functionality is moving to Lightning Experience so you have more control and flexibility in customizing the user experience. During this transition period, some Bitbucket setup and configuration tasks, such as creating a DevOps Center project for Bitbucket, are performed in Lightning Experience instead of directly in the DevOps Center app.

1. In the DevOps Center app, from the Lightning Experience menu, select **Projects**.
    
    ![Projects is the first entry on the Lightning Experience dropdown menu.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/devops_center_setup/images/lex-menu-projects.png)
2. (Optional) Select **All** to view all DevOps Center projects in the Projects list view.
3. Click **New**.
4. In the New Projects dialog, enter a unique project name and optional description.
5. In the Platform Repository field, enter or search for the appropriate Bitbucket repository.
    
    Copy the full repository name, or search by entering the starting string.
6. Click **Save**.
    
    DevOps Center opens the project’s record page.
7. Click **View in DevOps Center** to continue project configuration in the DevOps Center app.
    
    If you upgraded from a previous version of DevOps Center, it’s possible that the View in DevOps Center button is missing. We recommend that you [add it to the page layout](https://help.salesforce.com/s/articleView?id=platform.devops_center_upgrade_update_project_layout.htm&release=264.0.0&type=5 "If you upgraded from a previous version of DevOps Center, the View in DevOps Center button doesn’t always show up in the Project page layout. If this navigational button is missing, add it back so you can easily navigate between the Lightning Experience record pages and the DevOps Center app when creating projects. You can alternatively access the DevOps Center app using App Launcher."); however, you can also launch the DevOps Center app from App Launcher.

In the DevOps Center app, add your project environments, build your pipeline, and create and assign work items.

#### See Also

- [Environment Management Options](https://help.salesforce.com/s/articleView?id=platform.devops_center_env_management_options.htm&release=264.0.0&type=5 "You have several options to manage your environments from the environment’s menu in the Pipeline Environments tab. Which menu options are available is determined by the environment type and whether the pipeline is activated.")
- [Plan Your Pipeline](https://help.salesforce.com/s/articleView?id=platform.devops_center_pipeline_plan.htm&release=264.0.0&type=5 "A pipeline defines the sequence of stages that work items progress as they go through the release lifecycle from development through to production (or some other final release stage).")
- [Create and Assign Project Work Items](https://help.salesforce.com/s/articleView?id=platform.devops_center_team_members_assign_work_items.htm&release=264.0.0&type=5 "Create work items so that when your team members open DevOps Center for the first time, project work is already identified and assigned to them.")