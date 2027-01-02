---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2bb74ba54a88635bd73052ec11c9abfbcb3faf121d90769f02b03b35e98d703f
title: Tableau Server Notifications
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/perf_alerts.md
canonical_url: https://help.tableau.com/current/server/en-us/perf_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ff93556e9f193b6129d76810135b353654f7fd295e596281ec12851fffebcac
description: Set up email notifications for disk space and process events on Tableau Server.
---
[Skip to main content](#main-content)

# Tableau Server Notifications

You can setup up email notifications when server is running out of disk space and for when server processes stop or start. These conditions often mean that there is an immediate problem.

To send notifications, Tableau Server must be able to connect to a mail server, also known as a Simple Mail Transfer Protocol (SMTP) server. An SMTP server is a service that you can send outbound email messages to (It doesn't handle incoming email). Before you configure notifications, you must first configure Tableau Server to communicate with your SMTP mail server. For more information, see [Configure SMTP Setup](https://help.tableau.com/current/server/en-us/config_smtp.htm).

Once you have configured your SMTP mail server, you can setup notifications for monitoring server health events. For more information, see [Configure Server Event Notification](https://help.tableau.com/current/server/en-us/email.htm).