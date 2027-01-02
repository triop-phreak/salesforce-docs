---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c5044e27daf624dfa0e7a9c5398f5052158c038beec93b1efa45d03f55959dc2
title: About Resource Monitoring Tool
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/rmt-intro.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/rmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ca5ae66199acebd91834f36ee20ca71b67755ab9e0038471f68e9af3fe315916
description: Overview of the Tableau Resource Monitoring Tool for monitoring server health.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# About Tableau Resource Monitoring Tool

This document gives you an overview of the Tableau Resource Monitoring Tool.

## What is Resource Monitoring Tool?

The Resource Monitoring Tool is a tool that you can use to monitor the health and performance of your Tableau Server. It gathers data from your Tableau Server to provide a comprehensive look at the health of Tableau Server. Using this tool, you can identify the cause of slow loading times, extract failures and other critical issues. To use the Resource Monitoring Tool, you must have Advanced Management enabled on your server. For more information on Advanced Management, see [About Tableau Advanced Management on Tableau Server](https://help.tableau.com/current/server-linux/en-gb/itm_intro.htm)

The Resource Monitoring Tool has two main components: Resource Monitoring Tool Server (RMT Server) and Agent.

- The RMT Server is where the data from Tableau Server is collated and served up through a web interface. This is also where you can configure, monitor and analyse the health and performance of Tableau Server.
- An Agent runs on each of the nodes in your Tableau cluster to monitor their performance and activity. The following diagram illustrates the interaction between a Tableau Server node and the RMT Server.

![A diagram that illustrates the transmission of hardware metrics, usage and performance metrics, and their corresponding user-friendly names and data structures from a master server to a node.](/tableau/current/en-gb/server-linux/en-gb/Img/rmt-data-flows-linux.png)

## Other articles in this section