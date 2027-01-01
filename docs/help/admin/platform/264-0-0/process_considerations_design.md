---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8d8a1c81132fecaabd1df5df138058c7337aba1432c1894e4c7f5b90eafcfc7
title: Considerations for Designing Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/process_considerations_design.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.process_considerations_design.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d72b8dd7c2169c2dd1443bd97ef55016da9ceabd766ff48aa7d8bb03c07b7ef
description: Before you design a process, understand the limitations and guidelines.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Considerations for Designing Processes

Before you design a process, understand the limitations and guidelines.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class="" id="process_considerations_design__d5455e343"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span id="process_considerations_design__d5455e347"><a name="process_considerations_design__d5455e347"></a><strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</span></td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Support and updates for Process Builder have ended as of December 31, 2025. This means that support won't be provided for any process and bugs in the Process Builder product won't be fixed. See [Workflow Rules & Process Builder End of Support](https://help.salesforce.com/s/articleView?id=001096524&type=1&language=en_US).

After December 31, 2025, existing processes continue to run, and you can activate, deactivate, and edit them; however, we recommend using Flow Builder. To migrate existing processes, plan your [switch to Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow_learning_map.htm&release=264.0.0&type=5 "Flow Builder combines the capabilities of workflow rules and Process Builder in a single point-and-click tool, making it easier to create a triggered process. If you created triggered processes with workflow rules or Process Builder, use the Migrate to Flow tool to move them to Flow Builder. Start by migrating and testing in a sandbox environment before moving your new flows to production.") and use the [Migrate to Flow](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow.htm&release=264.0.0&type=5 "Use the Migrate to Flow tool to convert your Process Builder processes and workflow rules into Flow Builder, including scheduled actions. The tool also supports partial migration of processes for most actions.") tool. For new automations, create flows in [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&release=264.0.0&type=5 "Automation reduces repetitive work and helps your team complete tasks faster and more accurately. With Flow Builder, you can build simple or complex automations, forms, and guided experiences with no code. You can add forms to Salesforce pages and Experience sites, and launch flows using buttons, record triggers, or schedules.").

We recommend that you use the most recent stable version of Google Chrome™.

- **[Best Practices for Designing Processes](https://help.salesforce.com/s/articleView?id=platform.process_considerations_design_bestpractices.htm&release=264.0.0&type=5)**  
    Before you design a process in Process Builder, understand the best practices.
- **[Process Builder Accessibility Considerations](https://help.salesforce.com/s/articleView?id=platform.process_accessibility.htm&release=264.0.0&type=5)**  
    Process Builder is 508-compliant, with one exception. You can’t close window dialogs with your keyboard.
- **[Considerations for Event Processes](https://help.salesforce.com/s/articleView?id=platform.process_considerations_design_event.htm&release=264.0.0&type=5)**  
    These considerations are specific to processes that start when a platform event message is received.
- **[Compatibility Considerations for Processes](https://help.salesforce.com/s/articleView?id=platform.process_considerations_design_compatibility.htm&release=264.0.0&type=5)**  
    Before you design a process, understand how processes interact with other Salesforce features, like custom objects and fields.
- **[Process Formula Limitations](https://help.salesforce.com/s/articleView?id=platform.process_criteria_formula.htm&release=264.0.0&type=5)**  
    Formulas that are used as conditions in a criteria node have some limitations. If a process contains an invalid formula, you can't save or activate the process.
- **[Considerations for Scheduling Process Actions](https://help.salesforce.com/s/articleView?id=platform.process_limits_scheduled.htm&release=264.0.0&type=5)**  
    Scheduled actions are supported only in record-change processes and event processes. The scheduled time depends on the type of schedule, whether the field changed, and whether the process was deactivated.
- **[Considerations for Processes that Send Custom Notifications](https://help.salesforce.com/s/articleView?id=platform.process_limits_customnotification.htm&release=264.0.0&type=5)**  
    Before you begin sending custom notifications, learn about important storage, recipient, and org limits.
- **[Considerations for Processes That Post to Chatter](https://help.salesforce.com/s/articleView?id=platform.process_considerations_chatter.htm&release=264.0.0&type=5)**  
    The Post to Chatter action doesn’t support Experience Cloud sites, and there are some limitations around what you put in the message.
- **[Considerations for Processes That Update Records](https://help.salesforce.com/s/articleView?id=platform.process_considerations_design_update.htm&release=264.0.0&type=5)**  
    Understand what happens when you change a record owner, update the same field multiple times, or update currency fields in a multiple currency org.

#### See Also

- [Best Practices for Designing Processes](https://help.salesforce.com/s/articleView?id=platform.process_considerations_design_bestpractices.htm&release=264.0.0&type=5 "Before you design a process in Process Builder, understand the best practices.")