---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0647dc68f755df699e5a368e3218768241a7cc3121323279bc6dc62907f2200b
title: Troubleshoot Desktop Licence Reporting
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/trouble_desk_license_rpts.md
canonical_url: https://help.tableau.com/current/server/en-gb/trouble_desk_license_rpts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b208d7c95884b1bc50ef149f1904d260db795c09dbd1e5dec39782640c951f5b
description: Troubleshoot Desktop license reporting administrative views.
---
[Skip to main content](#main-content)

# Troubleshoot Desktop Licence Reporting

When Tableau Server and Tableau Desktop instances are properly configured, Tableau Desktop licence usage information is available in two administrative views, [Tableau Desktop Licence Usage](https://help.tableau.com/current/server/en-gb/adminview_desktop_license_usage.htm) and [Tableau Desktop Licence Expiration](https://help.tableau.com/current/server/en-gb/adminview_desktop_license_expiration.htm). If you can't see these views, check the requirements below. If you can see the views but there is no data in them, you can troubleshoot by using the Troubleshooting topic in the Desktop Deployment Guide: [Troubleshooting licence reporting](https://help.tableau.com/current/desktopdeploy/en-gb/desktop_deploy_troubleshoot.htm#trouble). For details on how to configure Tableau Desktop, see [Configure Desktop Licence Reporting](https://help.tableau.com/current/desktopdeploy/en-gb/desktop_deploy_reporting_admin.htm) in the Tableau Desktop Deployment Guide.

## Administrative views aren't available

The Desktop Licence Reporting administrative views are available only to Tableau Server administrators. If you do not see links to the Desktop Licence Usage and Desktop Licence Expiration views on the Server Status page (select Manage All Sites from the sites menu), verify the following:

- You are signed in as a Tableau Server administrator.
- You are running a version of Tableau Server 10.0 or later, and users are running Tableau Desktop version 10.0 or later. Desktop Licence Reporting is available beginning with version 10.0 of Tableau Server and Tableau Desktop.
- Tableau Server has Desktop Licence Reporting enabled. (The feature is disabled by default.) For more information, see [Enable and configure Desktop licence reporting](https://help.tableau.com/current/desktopdeploy/en-gb/desktop_deploy_reporting_admin.htm#enable).