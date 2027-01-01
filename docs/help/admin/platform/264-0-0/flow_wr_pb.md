---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94551e713b42d34b2754c2f4924596d62ccf08b59602b2cc1e00c1376cebf8ef
title: Legacy Salesforce Flow Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_wr_pb.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_wr_pb.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d445cc30f64a7401f8d02d65e06db03c14e4b789c4d0b9959b7f3cc154eb8d38
description: Legacy Salesforce Flow features include Process Builder and Workflow Rules.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Legacy Salesforce Flow Features

Legacy Salesforce Flow features include Process Builder and Workflow Rules.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Starting in Winter ’23, you can’t create new processes or workflow rules. You can still activate, deactivate, and edit any existing processes and workflow rules. To migrate existing processes or workflow rules, use the process in [Move Processes and Workflows to Flow Builder with the Migrate to Flow Tool](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow.htm&release=264.0.0&type=5 "Use the Migrate to Flow tool to convert your Process Builder processes and workflow rules into Flow Builder, including scheduled actions. The tool also supports partial migration of processes for most actions."). For new automations, create flows in [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&release=264.0.0&type=5 "Automation reduces repetitive work and helps your team complete tasks faster and more accurately. With Flow Builder, you can build simple or complex automations, forms, and guided experiences with no code. You can add forms to Salesforce pages and Experience sites, and launch flows using buttons, record triggers, or schedules.").

- **[Switch to Flow Builder Learning Map](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow_learning_map.htm&release=264.0.0&type=5)**  
    Flow Builder combines the capabilities of workflow rules and Process Builder in a single point-and-click tool, making it easier to create a triggered process. If you created triggered processes with workflow rules or Process Builder, use the Migrate to Flow tool to move them to Flow Builder. Start by migrating and testing in a sandbox environment before moving your new flows to production.
- **[Process Builder](https://help.salesforce.com/s/articleView?id=platform.process_overview.htm&release=264.0.0&type=5)**  
    Many of the tasks you assign, the emails you send, and other record updates are vital parts of your standard processes. Instead of doing this repetitive work manually, you can configure flows or processes to do it automatically. We strongly recommend using Flow Builder, but Process Builder can also help you automate your business processes and give you a graphical representation as you build it.
- **[Classic Approval Processes](https://help.salesforce.com/s/articleView?id=platform.what_are_approvals.htm&release=264.0.0&type=5)**  
    It’s likely that you’re familiar with process automation in the form of workflow rules. Approval processes take automation one step further, letting you specify a sequence of steps that are required to approve a record.
- **[Workflow Rules](https://help.salesforce.com/s/articleView?id=platform.customize_wf.htm&release=264.0.0&type=5)**  
    Workflow rules are a legacy automation feature that let you define conditions and actions for records in your org. Support ended on December 31, 2025. Use Flow Builder for new automations and migrate existing rules as needed.