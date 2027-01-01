---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cad20302c7b00410569fcaa4d1cee800e8415ab42015b3eccd735dc9d9a1decc
title: Track Installations and Refreshes from the Monitor Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_monitor_installed_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_monitor_installed_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3cc8c6c6945bd28006a23190599a284a60a26a53071b5674a42c86a8a70501ca
description: The Monitor tab lists every create, update, and refresh event for the templated apps in your org. Use it to confirm that an installation finished successfully, find out why an event failed, or inspect the runtime state used during installation.
products:
  - Tableau Next
release: "264"
---
# Track Installations and Refreshes from the Monitor Tab

The Monitor tab lists every create, update, and refresh event for the templated apps in your org. Use it to confirm that an installation finished successfully, find out why an event failed, or inspect the runtime state used during installation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in:</td></tr></tbody></table>

![The Monitor tab with a list of app event details.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_app_hub_monitor_tab.png)

For each event, the list shows the event name, app name, status, the user who started it and when, the duration, overview, and log level. At run time, the task overview shows how many tasks are successful, failed, and not started. After completion, it shows the total successful or failed tasks.

To narrow the list, change **View** to a specific app instance or use the search box to find an event by name.

## View Task Details for an Event

Click an event name to open its task list.

![The task list for an event, showing each task's type, phase, status, start time, duration, and message.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_app_hub_event_task_list.png)

The task list shows every task that the event ran, including its task type, phase, status, start time, duration, and message. Event phases include validate, execute, or finish.

The amount of detail depends on the log level set when the event ran. For example, setting your log level to Warning logs only execute and finish phase messages, while setting it to Fine and higher adds validate phase messages and additional detailed log entries.

Skipped tasks show with a Skipped status. This status occurs when a task type doesn't implement a particular phase.

## Inspect Task Logs and State

Click a task name to open the task details page. Switch between two views:

- **Log View**—shows each log message that the task wrote, including time, user, log level, phase, source, and message text.
    
    ![The log view for task details.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_app_hub_event_task_details.png)
- **State View**—shows the run time state of the app at the time of the task. The state is organized into expandable context sections, including User, Org, DataCloud, Variables, App, Dataspace, DataModelObjects, DataTransforms, Chain, and Template.
    
    ![The state view for task details showing expandable sections for the app context items.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_app_hub_event_task_state_view.png)

Use the state view to confirm that your template rules and conditionals have the expected values. Mismatched or missing values are a common root cause of installation failures, especially for custom templates.