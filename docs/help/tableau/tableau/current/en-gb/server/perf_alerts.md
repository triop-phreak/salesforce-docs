---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 029f5eccf0b025cd3cb1691c8ff80b48124306717a956ac8276378edd7293528
title: Tableau Server Notifications
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/perf_alerts.md
canonical_url: https://help.tableau.com/current/server/en-gb/perf_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 52e4b59521a8b70b19efeef239584919def10dc736e4d54481953e3c499aff4d
description: Set up email notifications for disk space and process events on Tableau Server.
---
[Skip to main content](#main-content)

# Tableau Server Notifications

You can setup up email notifications when server is running out of disk space and for when server processes stop or start. These conditions often mean that there is an immediate problem.

To send notifications, Tableau Server must be able to connect to a mail server, also known as a Simple Mail Transfer Protocol (SMTP) server. An SMTP server is a service that you can send outbound email messages to (it doesn't handle incoming email). Before you configure notifications, you must first configure Tableau Server to communicate with your SMTP mail server. For more information, see [Configure SMTP Setup](https://help.tableau.com/current/server/en-gb/config_smtp.htm).

Once you have configured your SMTP mail server, you can setup notifications for monitoring server health events. For more information, see [Configure Server Event Notification](https://help.tableau.com/current/server/en-gb/email.htm).