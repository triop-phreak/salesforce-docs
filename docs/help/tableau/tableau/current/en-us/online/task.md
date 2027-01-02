---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f7677e10a9a35d158c155f95e58123190f7046e9d656392fae0b71f32a616d3b
title: Manage  Tasks
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/task.md
canonical_url: https://help.tableau.com/current/online/en-us/task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8397dd193a4d2d4143e25d33a77e48f9d44277279643198f0ad8e40e9ad4ed09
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

[Notify Owners When Extract Refreshes Fail](https://help.tableau.com/current/online/en-us/to_refresh_enable_emails.htm)