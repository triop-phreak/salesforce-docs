---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8578f1e65cf4939b0856914518f73691e0c5eddc6b05028825fdb0b67feb4df8
title: What’s The Difference Between the Stages and Environments Tabs?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_pipeline_tabs.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_pipeline_tabs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b42aea96d9bf817439ef6c3956d6aba2df020a2f8fa53b48bc4895d57223c43
description: After the pipeline is activated, the Stages tab appears as a first tab on the Pipeline page.
products:
  - Salesforce Platform
release: "264"
---
# What’s The Difference Between the Stages and Environments Tabs?

After the pipeline is activated, the Stages tab appears as a first tab on the Pipeline page.

The Stages tab (1) is where you promote work items through the pipeline. Work items appear in the Approved Work Items column (2) after they have been marked `Ready to Promote`.

![Pipeline Stages view with callouts to the Stages tab and Approved Work Items column.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/devops_center_setup/images/pipeline-diffs-stages-envs.png)

In the Environments tab, you can:

- Continue to configure the pipeline stages, if the pipeline is not active.
- Deactivate your pipeline (1), if you haven’t promoted any work items. After a work item has been promoted, you can no longer deactivate it.
- Remove or swap an environment (2). You can remove a dev environment only if changes haven’t been committed in a work item. You can remove a pipeline environment only if the pipeline isn’t activated.
- Initiate a synchronization process if a development environment is out sync with the next pipeline stage (3). Available after pipeline is activated.
- View version information about each stage (4). This information provides a quick visual comparison regarding what version exists in each pipeline stage relative to the other stages. In the example, the version for each pipeline is “na” because nothing has been promoted yet.
- Access environments directly with a click (5).

![Pipeline Environments tab.Pipeline Environments tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/devops_center_setup/images/pipeline-env-tab.png)

#### See Also

- [Create and Assign Project Work Items](https://help.salesforce.com/s/articleView?id=platform.devops_center_team_members_assign_work_items.htm&release=264.0.0&type=5 "Create work items so that when your team members open DevOps Center for the first time, project work is already identified and assigned to them.")