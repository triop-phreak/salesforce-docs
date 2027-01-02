---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 689eaa985ddc9e9f7aa656745ee192fe70b447b36067bc62a9e19366b2f2155d
title: Performance Monitoring Overview
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/perf_monitor.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/perf_monitor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab66250ef8b1c545810776a7b64161df9c9b8889e24f82494ff0abbb991aae2a
description: Overview of monitoring Tableau Server performance and resource usage.
---
[Skip to main content](#main-content)

# Performance Monitoring Overview

When you monitor a server, you collect and analyze data that signals whether the server is performing badly or running into problems. For example, if you notice that your server is using 100% of its processing capacity for long periods of time, you know that there's a problem.

The data that you need to collect and analyze can be broken down into the following broad categories:

- Resource usage data—how Tableau Server uses hardware resources like diskspace, memory, and processors.
- Session and load time data—how users interact with Tableau Server, including how long it takes for views to load and how many concurrent users there are.
- Background task data—how Tableau Server runs tasks that are not directly tied to a user action. For example, background tasks include extract refresh tasks, subscription tasks, and more.

Some of this data, including load time data and extract refresh data, is already accessible from the administrative views that are built into Tableau Server. However, to collect resource usage data you need to use a external performance monitoring tools. To collect additional load time data and background task data, you can connect to the Tableau Server repository.

For more information on the built-in administrative views, see [Administrative Views](https://help.tableau.com/v0.0/server-linux/en-us/adminview.htm) .

**Note:** To use the sample workbook and to publish views to Tableau Server, you must have Tableau Desktop.

## Other articles in this section