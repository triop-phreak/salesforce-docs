---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d6f255503b27a92b952aaaca74b9141d4b8d404af60c379ded2cbc227c5d161a
title: Tableau Server Notifications
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server/perf_alerts.md
canonical_url: https://help.tableau.com/v0.0/server/en-us/perf_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 94d06c30b0ca0426b84091ffa87f3ceef67b76c7ab073cae5957987c3867bd7a
description: Set up email notifications for disk space and process events on Tableau Server.
---
[Skip to main content](#main-content)

# Tableau Server Notifications

You can setup up email notifications when server is running out of disk space and for when server processes stop or start. These conditions often mean that there is an immediate problem.

To send notifications, Tableau Server must be able to connect to a mail server, also known as a Simple Mail Transfer Protocol (SMTP) server. An SMTP server is a service that you can send outbound email messages to (It doesn't handle incoming email). Before you configure notifications, you must first configure Tableau Server to communicate with your SMTP mail server. For more information, see [Configure SMTP Setup](https://help.tableau.com/v0.0/server/en-us/config_smtp.htm).

Once you have configured your SMTP mail server, you can setup notifications for monitoring server health events. For more information, see [Configure Server Event Notification](https://help.tableau.com/v0.0/server/en-us/email.htm).