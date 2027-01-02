---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aaa55c3fbc82d53cb0b13d02d65ee8ffb6f73cda1ad395ed4ac18ddedb68903d
title: Built-in alerts
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/blueprint/bp_built_in_alerts.md
canonical_url: https://help.tableau.com/v0.0/blueprint/en-gb/bp_built_in_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 33760c5cd0425ff7dcefdfd8eb513b8a730bcec4793285fb3ee2ff7697474261
description: Blueprint overview of built-in Tableau Server and Cloud alerts for process and service health.
---
[Skip to main content](#main-content)

# Built-in alerts

> [!TIP]
> 
> This content is part of Tableau Blueprint – a maturity framework allowing you to zoom in and improve how your organisation uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-gb/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

If Tableau Server processes go down, the application state will be degraded or even fail depending on the process that goes down. During installation and configuration ([Windows](https://help.tableau.com/current/server/en-gb/install_config_top.htm) | [Linux](https://help.tableau.com/current/server-linux/en-gb/install_config_top.htm)), Tableau Server was [configured with an SMTP email server](https://help.tableau.com/current/server/en-gb/config_smtp.htm) to notify the specified email distribution list about [system alerts and failures](https://help.tableau.com/current/server/en-gb/email.htm). With system alerts enabled, you will be notified by email of process up, down and failover events, as well as drive space constraints. See below for recommended settings.

![A dialog to configure email notifications for server events.](/tableau/next/en-gb/blueprint/en-gb/Img/bp_built_in_alerts.png)

BEST PRACTICE RECOMMENDATION:

Enable system health monitoring in Tableau Services Manager for process up, down and failover events, licence reporting and disk space. Use an email distribution group for administrators rather than an individual’s email address for notifications. If you are using the [Resource Monitoring Tool](https://help.tableau.com/current/server/en-gb/rmt-intro.htm), keep thresholds synchronised.

## Tableau Cloud

Tableau Cloud Site Administrators should subscribe to [Salesforce Trust](https://status.salesforce.com/products/tableau) updates to get email or SMS notifications when Tableau creates, updates or resolves an incident. At any time, you can visit the [Salesforce Trust](https://status.salesforce.com/products/tableau) page to view system status.

For extract refresh failures, the Tableau Cloud site administrator should enable Tableau Cloud to send email to the owner of a data source when its scheduled extract refresh is not completed successfully. The data source owner can then opt out individually in their account settings. For more information, see [Notify owners when extract refreshes fail](https://help.tableau.com/current/online/en-gb/to_refresh_enable_emails.htm). For data sources that are refreshed through Tableau Bridge, notifications will vary. For more information, see [Manage Email Alerts for Bridge](https://help.tableau.com/current/online/en-gb/to_bridge_alerts.htm).