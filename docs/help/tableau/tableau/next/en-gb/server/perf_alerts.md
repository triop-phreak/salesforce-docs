---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5661506b01dd35b334b177394f2112bbb0ba447db875b092140ea32d20a2a9bf
title: Tableau Server Notifications
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server/perf_alerts.md
canonical_url: https://help.tableau.com/v0.0/server/en-gb/perf_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 89df4567db5b6f531cb3953bf6e086211d36d46b7da13eb3238c1f505422d503
description: Set up email notifications for disk space and process events on Tableau Server.
---
[Skip to main content](#main-content)

# Tableau Server Notifications

You can setup up email notifications when server is running out of disk space and for when server processes stop or start. These conditions often mean that there is an immediate problem.

To send notifications, Tableau Server must be able to connect to a mail server, also known as a Simple Mail Transfer Protocol (SMTP) server. An SMTP server is a service that you can send outbound email messages to (it doesn't handle incoming email). Before you configure notifications, you must first configure Tableau Server to communicate with your SMTP mail server. For more information, see [Configure SMTP Setup](https://help.tableau.com/v0.0/server/en-gb/config_smtp.htm).

Once you have configured your SMTP mail server, you can setup notifications for monitoring server health events. For more information, see [Configure Server Event Notification](https://help.tableau.com/v0.0/server/en-gb/email.htm).