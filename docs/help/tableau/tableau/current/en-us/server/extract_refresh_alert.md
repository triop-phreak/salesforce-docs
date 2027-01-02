---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0271e3403165dce63bce9a539a5d3fc3948bfa27503b44407aada55bf49f5083
title: Handle Extract Refresh Alerts
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/extract_refresh_alert.md
canonical_url: https://help.tableau.com/current/server/en-us/extract_refresh_alert.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8182df810e47926a228a879cb2e20b033d0baa4479f338bf4a2b31708951acdd
description: Handle and resolve extract refresh alerts and suspended refreshes on Tableau Server.
---
[Skip to main content](#main-content)

# Handle Extract Refresh Alerts

When Tableau Server cannot complete a scheduled refresh, an alert appears to indicate that the refresh has failed. If a scheduled refresh fails five consecutive times, Tableau Server suspends the refresh. When a refresh is suspended, Tableau Server does not try to run it again until someone takes an action that attempts to correct the cause of the failure.

**Note:** The number of consecutive failures for a refresh is set to five by default, but can be changed by a Tableau Server administrator, using the `backgrounder.failure_threshold_for_run_prevention` opti0n. For more information, see [tsm configuration set Options](https://help.tableau.com/current/server/en-us/cli_configuration-set_tsm.htm).

![Alerts menu with three related icons.](/tableau/current/en-us/server/en-us/Img/maintenance_alerts.png)

You will see the Alerts menu only if an extract refresh failed and you are:

- A system or site administrator
- The author of the workbook or data source that couldn’t be refreshed
- The author of a workbook that connects to a data source that couldn’t be refreshed

When you open the Alerts menu you can see more information about the refresh failure(s):

![Details of a maintenance alert for an outdated data source.](/tableau/current/en-us/server/en-us/Img/maintenance_alerts_details.png)

When a Data source is listed as Embedded it means that the data source definition (which includes things like the data source credentials or the database name) is embedded, or resides, within the workbook itself, originally created in Tableau Desktop.

When a data source name or workbook name is listed as the Data source (for example, Data source: sales\_data), it means that the data source is a Tableau Server data source. The data source definition resides on Tableau Server.

In the Data pane on Tableau Desktop, you can determine whether the data source is on Tableau Server or is local. If the data source is on the server, a Tableau icon is displayed next to the data source name instead of a database icon :  

![A menu with a highlighted option for population data.](/tableau/current/en-us/server/en-us/Img/data_source_ts_icon.png)

## Resolving Extract Refresh Problems

To resolve refresh issues, you can take any of these actions, based on the cause indicated in the alert:

- **Errors related to access token validation or user credentials**
    
    You can resolve some extract refresh problems by clicking the Connection Details in the alert. Select the check box next to the problematic data source, click Actions > Edit Connection, and then enter the missing information. Click Save when you're done. After you update the connection information, Tableau Server restarts the refresh schedule.
    
    If you originally embedded the credentials or other data connection information when you published the workbook or data source from Tableau Desktop, you can also republish the workbook or data source. As part of the publishing process, you can choose to set a new refresh schedule. If you don't choose a new schedule, Tableau Server restarts the existing schedule.
- **Errors that indicate the database was unreachable**
    
    Confirm that the database is online and that you can sign in to access the data. You can use the Try again link in the alert to restart the refresh schedule.
- **Errors when using user filters or impersonation**
    
    See the [Tableau Knowledge Base](https://kb.tableau.com/articles/issue/extract-refresh-unsuccessful-when-using-user-filters).

If the problem cannot be corrected by editing the data connection, you will need to resolve it in Tableau Desktop and republish the workbook.

**Tip:** Administrators can edit data connections at any time on the Data Connections page, accessible from each site by clicking the Content tab and Data Connections