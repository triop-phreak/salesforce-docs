---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0df0fba3522c96723d7e922772cfbaf9875d92ff5e128fb5a645ce9b194eb078
title: Built-in Alerts
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/blueprint/bp_built_in_alerts.md
canonical_url: https://help.tableau.com/current/blueprint/en-us/bp_built_in_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a293f39508d90154f98dd0b23edaeb38a487a2e423ca73652c895a47c4b1f1ef
description: Blueprint overview of built-in Tableau Server and Cloud alerts for process and service health.
---
[Skip to main content](#main-content)

# Built-in Alerts

> [!TIP]
> 
> This content is part of Tableau Blueprint—a maturity framework allowing you to zoom in and improve how your organization uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

If Tableau Server processes go down, the application state will be degraded or even fail depending on the process that goes down. During installation and configuration ([Windows](https://help.tableau.com/current/server/en-us/install_config_top.htm) | [Linux](https://help.tableau.com/current/server-linux/en-us/install_config_top.htm)), Tableau Server was [configured with an SMTP email server](https://help.tableau.com/current/server/en-us/config_smtp.htm) to notify the specified email distribution list about [system alerts and failures](https://help.tableau.com/current/server/en-us/email.htm). With system alerts enabled, you will be notified by email of process up, down, and failover events and drive space constraints. See below for recommended settings.

![A dialog to configure email notifications for server events.](/tableau/current/en-us/blueprint/en-us/Img/bp_built_in_alerts.png)

BEST PRACTICE RECOMMENDATION:

Enable system health monitoring in Tableau Services Manager for process up, down and failover events, license reporting, and disk space. Use an email distribution group of administrators rather than an individual's email address for notifications. If you are using the [Resource Monitoring Tool](https://help.tableau.com/current/server/en-us/rmt-intro.htm), keep thresholds synchronized.

## Tableau Cloud

Tableau Cloud Site Administrators should subscribe to [Salesforce Trust](https://status.salesforce.com/products/tableau) updates to get email or SMS notifications when Tableau creates, updates or resolves an incident. At any time, you can visit the [Salesforce Trust](https://status.salesforce.com/products/tableau) page to view system status.

For extract refresh failures, the Tableau Cloud Site Administrator should enable Tableau Cloud to send email to the owner of a data source when its scheduled extract refresh does not complete successfully. The data source owner can then opt out individually in their account settings. For more information, see [Notify Owners When Extract Refreshes Fail](https://help.tableau.com/current/online/en-us/to_refresh_enable_emails.htm). For data sources that are refreshed through Tableau Bridge, notifications will vary. For more information, see [Manage Email Alerts for Bridge](https://help.tableau.com/current/online/en-us/to_bridge_alerts.htm).