---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60928283f0b52b936f7b67cb5f0084405d9d4913fdc70e770477240fa03d42d3
title: Indicate That Work Items Are Ready to Promote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_work_item_ready_to_promote.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_ready_to_promote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f58c4b61e029bce8e7acf3a521822da9296dd6ac3b60b1b5fdc76fb7e3897721
description: After the work item is reviewed, a team member approves the work item to be ready to promote. Work items aren’t available for promotion through the pipeline until they are in the Ready to Promote status.
products:
  - Salesforce Platform
release: "264"
---
# Indicate That Work Items Are Ready to Promote

After the work item is reviewed, a team member approves the work item to be ready to promote. Work items aren’t available for promotion through the pipeline until they are in the Ready to Promote status.

You can click the toggle again to indicate that the work item isn’t yet ready to promote. This toggle is available until the work item has been promoted.

If you merged the pull request directly in the source control repository, the work item is automatically moved into the Ready to Promote status and can’t be changed back. Because the change is now in the next stage's branch, your only option is to complete the promotion.

For guidelines regarding how many work items to have in a pipeline stage and how many to promote at one time, see [Promote Work Items Through Your Pipeline](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_items_promote.htm&release=264.0.0&type=5 "You promote work items through a pipeline, which defines the sequence of stages that work items progress as they go through the release lifecycle from development to production (or some other final stage). You can have any number of pipeline stages. Your team manager built the pipeline when configuring DevOps Center.").