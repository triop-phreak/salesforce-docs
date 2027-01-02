---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e10b7a07c960f3f97668391c7ddd6cfe5ba2216568aa112195c84e4b44eb5618
title: Troubleshoot Refresh Issues - Tableau Cloud
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/online/to_refresh_troubleshoot.md
canonical_url: https://help.tableau.com/v0.0/online/en-us/to_refresh_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ff64fedad54f8a5c48e562dc69139d01ec2a390fc3da5ecf9b44444117cc33f
description: Troubleshoot extract refresh failures on Tableau Cloud.
---
[Skip to main content](#main-content)

# Troubleshoot Refresh Issues

When Tableau Cloud is unable to complete a scheduled refresh, an alert appears to indicate that the refresh has failed. If a scheduled refresh fails five consecutive times, Tableau Cloud suspends the refresh. When a refresh is suspended, Tableau Cloud does not try to run it again until you take an action that attempts to correct the cause of the failure.

To display an alert that describes the reason the refresh failed, select the notification icon (![A new notification icon.](/tableau/next/en-us/online/en-us/Img/notification_indicator.png)) in the upper-right corner of the browser window.

### Resolve errors and resume suspended refreshes

To help resolve refresh issues, you can take any of these actions, based on the cause indicated in the alert:

- **Errors related to access token validation or user credentials**
    
    To correct these issues, click the Connection Details link in the alert to go to the Connection tab on the data source page for the data source whose scheduled failed. On the Connections tab, select the check box next to the data connection, and click Edit Connection so you can update a user name or password, or select a different access token. After you update the connection information, Tableau Cloud restarts the refresh schedule.
    
    ![Edit Connection for a data extract.](/tableau/next/en-us/online/en-us/Img/refresh_troubleshoot_connectionstab.png)
    
    If you originally embedded the credentials or other data connection information when you published the workbook or data source from Tableau Desktop, you can also republish the workbook or data source. As part of the publishing process, you can choose to set a new refresh schedule. Otherwise, Tableau Cloud restarts the existing schedule.
- **Errors that indicate the database was unreachable**
    
    Confirm that the underlying database is online and that you can sign in to access its data. You can use the Try again link in the alert to restart the refresh schedule.
- **Errors related to Tableau Bridge**
    
    To troubleshoot errors related to Bridge, see [Troubleshoot Private Network Issues](https://help.tableau.com/v0.0/online/en-us/to_bridge_troubleshoot.htm).
- **Errors related to Tableau Prep**
    
    To troubleshoot error related to Tableau Prep, see [Monitor Flow Health](https://help.tableau.com/current/online/en-us/prep_conductor_monitor_flow.htm).