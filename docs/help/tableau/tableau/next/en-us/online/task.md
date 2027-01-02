---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4e7258364e560567c5bece5f194e07860aaa1b3121ff87eeaffc286ed96cb446
title: Manage  Tasks
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/online/task.md
canonical_url: https://help.tableau.com/v0.0/online/en-us/task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e3607087dcb0f0fd922ea905faf983c85f2af80b038c1000687f1cec854bec6
description: Manage scheduled extract refreshes and flow tasks on a site.
---
[Skip to main content](#main-content)

# Manage Tasks

Administrators can manually refresh extracts or delete their schedules. For Tableau Prep flows, Administrators can manually run flows, edit and delete schedules.

1. Sign in to the site that has the schedules you want to manage, and then click Tasks.
2. Select one or more scheduled extract refreshes.
3. From the Actions menu, do any of the following:
    
    - Select Change Schedule, and choose a new schedule from the list.
    - Select Run Now to refresh manually.
        
        **Note:** If an extract does not have a scheduled refresh, you can refresh it on demand from the Data Connections page.
    - Select Delete to completely remove the schedule for the selected data sources.

## Manage flow tasks

Administrators can change the frequency for a flow schedule, change the priority, as well as edit a schedule for a flow or manually run the flow, all from the Tasks page.

1. Sign in to the site that has the schedules you want to manage, and then click Tasks.
2. On the Flow tab, select one or more flows that you want to manage.
3. From the Actions menu, do any of the following:
    
    - Select Run Now to run the flows manually.
    - Select Edit Task to edit the flow task.
    - Select Change Schedule, choose a new schedule from the list, then select Change Frequency.
    - Select Delete to completely remove the schedule for the selected flows.

## See also

[Notify Owners When Extract Refreshes Fail](https://help.tableau.com/v0.0/online/en-us/to_refresh_enable_emails.htm)