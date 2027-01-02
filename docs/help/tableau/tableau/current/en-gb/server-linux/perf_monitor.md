---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e6e1ada1331f650fb5074bcbf9fd37b3974673eb41de1a3b7af328f8342ad602
title: Performance Monitoring Overview
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/perf_monitor.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/perf_monitor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c79a1577d1a0ab38704f39bca68cb0f61bb55640144003853e85abd52e9f7fff
description: Overview of monitoring Tableau Server performance and resource usage.
---
[Skip to main content](#main-content)

# Performance Monitoring Overview

When you monitor a server, you collect and analyse data that signals whether the server is performing badly or running into problems. For example, if you notice that your server is using 100% of its processing capacity for long periods of time, you know that there's a problem.

The data that you need to collect and analyse can be broken down into the following broad categories:

- Resource usage data – how Tableau Server uses hardware resources like diskspace, memory, and processors.
- Session and load time data – how users interact with Tableau Server, including how long it takes for views to load and how many concurrent users there are.
- Background task data – how Tableau Server runs tasks that are not directly tied to a user action. For example, background tasks include extract refresh tasks, subscription tasks and more.

Some of this data, including load time data and extract refresh data, is already accessible from the administrative views that are built into Tableau Server. However, to collect resource usage data you need to use a external performance monitoring tools. To collect additional load time data and background task data, you can connect to the Tableau Server repository.

For more information on the built-in administrative views, see [Administrative Views](https://help.tableau.com/current/server-linux/en-gb/adminview.htm) .

**Note:** To use the sample workbook and to publish views to Tableau Server, you must have Tableau Desktop.

## Other articles in this section