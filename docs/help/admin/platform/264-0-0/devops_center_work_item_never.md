---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aaf1864bc7dc4578c5523857e11b778febbda542925e58607bcfa0d46464ab7b
title: Change Work Item Status to Never
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_work_item_never.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_never.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e21dd8a051d38897e451ecef7811912744d6143f3301dc26046ea834bd9c689
description: Use the Never status when plans change, when you need to start over, or when a change conflicts with another work item’s promotion.
products:
  - Salesforce Platform
release: "264"
---
# Change Work Item Status to Never

Use the Never status when plans change, when you need to start over, or when a change conflicts with another work item’s promotion.

Setting the status to **Never** makes the work item inactive and returns the committed component files and configuration data to the list of available changes. You can then recommit these changes to a different work item.

- Change a work item's status to **Never** before it’s promoted to a pipeline stage.
- Changing the status to **Never** is irreversible.

From the work item menu, select **Change Status to Never**, then click **Confirm**.

![Work Item drop down menu showing the option to Change Status to Never.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/work-item-never-menu.png)