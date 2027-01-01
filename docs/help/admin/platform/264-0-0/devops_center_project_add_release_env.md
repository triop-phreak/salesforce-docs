---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bcd087f870a8ff1327cb043523db3d0bcc027d4e5a1f330650d04eda4f129af5
title: Add the Release Environment for the Project
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_project_add_release_env.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_project_add_release_env.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a36394739d9b75fa8bef43af9c69949f23b6959df98a6aef9dc5b85a8063510f
description: At a minimum, projects require a release environment (often your production org) and one developer environment. Be sure all team members are users in this environment if they require access to it to perform deployments to it from within DevOps Center.
products:
  - Salesforce Platform
release: "264"
---
# Add the Release Environment for the Project

At a minimum, projects require a release environment (often your production org) and one developer environment. Be sure all team members are users in this environment if they require access to it to perform deployments to it from within DevOps Center.

1. On the All Projects page, under Release Environment, click **Click to Create Pipeline**.
2. In the Pipeline Environments page, find the Production stage, then click **Connect Environment**.
3. Provide a unique name for the production environment and indicate the environment type.
    
    By default, DevOps Center populates this field with the project name + Production. Environment names must be unique across projects.
    
    ![Add Release Environment dialog.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/devops_center_setup/images/add-release-environment.png)
4. Click **Log In**.
5. Log in to the environment.
6. To allow this environment to connect to DevOps Center, click **Confirm**.
    
    DevOps Center uses an OAuth process to remember your credentials. The release environment URL is now listed on the Projects page. Now define the development environments for this project.