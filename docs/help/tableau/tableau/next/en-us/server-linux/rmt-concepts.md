---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 59794015e4087f617eaaee3125bdfacdc38e96df24a1cea376b1696c5fb3e482
title: Concepts
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/rmt-concepts.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/rmt-concepts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 51467f6171fc93dfaa7979bbd50d35cf0b7d489e2e7264be2f08a9f90bac15eb
description: Understand core Resource Monitoring Tool concepts and terminology.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Concepts

This document briefly explains some of Tableau Resource Monitoring Tool core concepts and defines some terminology you will see often.

In an effort to align with our company values of Equality, we have changed non-inclusive terminology where possible. However, you may continue to see the terms in CLI commands and options and other instances. For more information, see [About Tableau Help](https://help.tableau.com/current/tableau/en-us/about-tableau-help.htm).

## Agent

Resource Monitoring Tool Agent runs as a background service on each of your Tableau servers. It must be installed on all the nodes in a Tableau Server installation that you want to monitor.

The agent is a lightweight process that monitors the Tableau activity and general performance of the server it is installed on. It reports those details back to the Resource Monitoring Tool Server.

## Resource Monitoring Tool Server (RMT Server)

The Resource Monitoring Tool Server hosts the web application that users interact with. It also does much of the background processing to collate and monitor the data from the agents. We will use the term **RMT Server** to refer to this component.

## Environment

_Environment_ is the term used to refer to a single node Tableau Server installation, or a Tableau Server cluster. In the RMT Server web interface, each node of the Tableau Server is called a **Server**.

Resource Monitoring Tool can monitor multiple Tableau Server installations. For example, you may have both production and staging Tableau Servers. In Resource Monitoring Tool, you can create two environments (_Production_ and _Staging_) and monitor both of those Tableau Server clusters.

## Environment Status

The _environment status_ indicates the state of the current Tableau environment. The status is determined by the number and type of incidents and the status of Tableau’s various processes. The following sections will describe what each status means in these terms.

#### OK

![Success icon.](/tableau/next/en-us/server-linux/en-us/Img/rmt-env-status-ok.png)

No warning or critical incidents have occurred today and there are not currently any failed processes.

#### Warning

![Warning icon.](/tableau/next/en-us/server-linux/en-us/Img/rmt-env-status-warning.png)

The Environment is in a **Warning** state when any of the following are true:

- At least one warning incident has occurred today.
- A process is **Unlicensed**.
- A process is **Offline**.

#### Critical

![No icon.](/tableau/next/en-us/server-linux/en-us/Img/rmt-env-status-critical.png)

The Environment is in a **Critical** state when any of the following are true:

- At least one critical incident has occurred today.
- The Primary Gateway is **Offline**.
- All instances of a process are **Unlicensed**.
- All instances of a process are **Offline**.

## Server

_Server_ is the term used to refer to each of nodes in the Tableau Server installation. Every machine that you install the Resource Monitoring Tool Agent on is considered a _Server_.