---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dbe2b127f3e725f8aed5ec3d427bafbc4f1b7aa3e3b185c70c784b4a22f1a7f4
title: About Resource Monitoring Tool
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/rmt-intro.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/rmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5a064f69e6f32bf8a2708d8b2210b90e304ee5b7aa9315ecd32dd245a67e36f1
description: Overview of the Tableau Resource Monitoring Tool for monitoring server health.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# About Tableau Resource Monitoring Tool

This document gives you an overview of the Tableau Resource Monitoring Tool.

## What is Resource Monitoring Tool?

The Resource Monitoring Tool is a tool that you can use to monitor the health and performance of your Tableau Server. It gathers data from your Tableau Server to provide a comprehensive look at the health of Tableau Server. Using this tool, you can identify the cause of slow load times, extract failures, and other critical issues. To use the Resource Monitoring Tool, you must have Advanced Management enabled on your server. For more information on Advanced Management, see [About Tableau Advanced Management on Tableau Server](https://help.tableau.com/v0.0/server-linux/en-us/itm_intro.htm)

The Resource Monitoring Tool has two main components: Resource Monitoring Tool Server (RMT Server) and Agent.

- The RMT Server is where the data from Tableau Server is collated and served up through a web interface. This is also where you can configure, monitor, and analyze the health and performance of Tableau Server.
- An Agent runs on each of the nodes in your Tableau cluster to monitor their performance and activity. The following diagram illustrates the interaction between a Tableau Server node and the RMT Server.

![A diagram that illustrates the transmission of hardware metrics, usage and performance metrics, and their corresponding user-friendly names and data structures from a master server to a node.](/tableau/next/en-us/server-linux/en-us/Img/rmt-data-flows-linux.png)

## Other articles in this section