---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2324e471cfedce0092418a18b1eab258bcbf4f3ae3ae53cb223861b9b8b8b0fe
title: Concepts
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/rmt-concepts.md
canonical_url: https://help.tableau.com/current/server/en-gb/rmt-concepts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2c64b22cf24be505346584aa982ea13193203ad28bbe32c45373689bb0c951fa
description: Understand core Resource Monitoring Tool concepts and terminology.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Concepts

This document briefly explains some of Tableau Resource Monitoring Tool core concepts and defines some terminology you will see often.

In an effort to align with our company values of Equality, we have changed non-inclusive terminology where possible. However, you may continue to see the terms in CLI commands and options and other instances. For more information, see [About Tableau Help](https://help.tableau.com/current/tableau/en-gb/about-tableau-help.htm).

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

![Success icon.](/tableau/current/en-gb/server/en-gb/Img/rmt-env-status-ok.png)

No warning or critical incidents have occurred today and there are not currently any failed processes.

#### Warning

![Warning icon.](/tableau/current/en-gb/server/en-gb/Img/rmt-env-status-warning.png)

The Environment is in a **Warning** state when any of the following are true:

- At least one warning incident has occurred today.
- A process is **Unlicensed**.
- A process is **Offline**.

#### Critical

![No icon.](/tableau/current/en-gb/server/en-gb/Img/rmt-env-status-critical.png)

The Environment is in a **Critical** state when any of the following are true:

- At least one critical incident has occurred today.
- The Primary Gateway is **Offline**.
- All instances of a process are **Unlicensed**.
- All instances of a process are **Offline**.

## Server

_Server_ is the term used to refer to each of nodes in the Tableau Server installation. Every machine that you install the Resource Monitoring Tool Agent on is considered a _Server_.