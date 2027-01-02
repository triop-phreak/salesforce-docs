---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f6b5baf29bbb868b0ad8ef9fbec0a8404e53912d8aba830bfb31cd05a210b1f6
title: Getting Started with Resource Monitoring Tool
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/rmt-getting-started.md
canonical_url: https://help.tableau.com/current/server/en-us/rmt-getting-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c83a5d23e079f95658bd670814cb861febb2549fd749aed0fe6d1ae9a229a7cd
description: Get started with the Tableau Resource Monitoring Tool, including prerequisites.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Get Started with Tableau Resource Monitoring Tool

This article will help you get started with Tableau Resource Monitoring Tool. It contains links to other articles about information you need to prepare before installing Resource Monitoring Tool, links to upgrade and other useful resources.

In an effort to align with our company values of Equality, we have changed non-inclusive terminology where possible. Because changing terms in certain places can causing a breaking change, we maintain the existing terminology. So, you may continue to see the terms in CLI commands and options, installation folders, configuration files. and other instances. For more information, see [About Tableau Help](https://help.tableau.com/current/tableau/en-us/about-tableau-help.htm).

## Pre-Installation

### Product Compatibility with Tableau Server

The Resource Monitoring Tool can be installed to monitor supported Tableau Server versions.

The table below lists the version compatibility between Resource Monitoring Tool(RMT) and Tableau Server:

<table style="width: 90%; margin-left: 0; margin-right: auto;" class="simple-table">
                    <colgroup><col>
                    <col>
                    <col>
                    </colgroup><thead>
                        <tr>
                            <th>RMT Version</th>
                            <th>OS support</th>
                            <th><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> Version</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>2026.2.x</td>
                            <td>Windows, Linux</td>
                            <td>2024.2.x, 2024.3.x, 2025.1.x, 2025.2.x, 2025.3.x, 2026.1.x, 2026.2.x</td>
                        </tr>
                        <tr>
                            <td>2026.1.x</td>
                            <td>Windows, Linux</td>
                            <td>2024.1.x, 2024.2.x, 2024.3.x, 2025.1.x, 2025.2.x, 2025.3.x, 2026.1.x</td>
                        </tr>
                        <tr>
                            <td>2025.3.x</td>
                            <td>Windows, Linux</td>
                            <td>
                                <p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x, 2025.1.x, 2025.3.x</p>
                            </td>
                        </tr>
                        <tr>
                            <td>2025.1.x, 2025.2.x</td>
                            <td>Windows, Linux</td>
                            <td>
                                <p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x, 2025.1.x</p>
                            </td>
                        </tr>
                        <tr>
                            <td>2024.2.x</td>
                            <td>Windows, Linux</td>
                            <td>
                                <p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x</p>
                            </td>
                        </tr>
                        <tr>
                            <td>2023.3.x</td>
                            <td>Windows, Linux</td>
                            <td>
                                <p>2022.3.x, 2023.1.x, 2023.3.x</p>
                            </td>
                        </tr>
                        <tr>
                            <td>2023.1.x</td>
                            <td>Windows, Linux</td>
                            <td>
                                <p>2022.3.x, 2023.1.x</p>
                            </td>
                        </tr>
                        <tr>
                            <td>2022.3.x</td>
                            <td>Windows, Linux</td>
                            <td>
                                <p>2022.3.x</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### Resource Monitoring Tool Server (RMT Server) and Agent Compatibility

Generally, we recommend that you install the same version of RMT Server and Agent to be sure that they are compatible. If you have Agents using versions not compatible with the RMT Server version, a critical incident is logged. For more information, see [Agent Incidents](https://help.tableau.com/current/server/en-us/rmt-incidents-agents-unlicensed.htm).

### Concepts and Terms

Get familiar with the concepts and terms used in the Resource Monitoring Tool topics. For more information, see [Concepts](https://help.tableau.com/current/server/en-us/rmt-concepts.htm).

### Setup Architecture

The Resource Monitoring Tool has two main components: Resource Monitoring Tool Server (RMT Server) and Agent. The RMT Server should be installed on its own machine, and the Agent is installed on each node of your Tableau Server Cluster. For a more details about the setup architecture, see [Install the Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/en-us/rmt-admin-installation.htm).

A high level view of the Resource Monitoring Tool setup. This diagram shows a three node Tableau Server Cluster.

![Diagram illustrating the relationships between a master server and Tableau server clusters for both production and development/testing.](/tableau/current/en-us/server/en-us/Img/rmt-setup-architecture.png)

### Minimum Hardware Requirements and Recommendations for Resource Monitoring Tool

Resource Monitoring Tool handles all of the processing, aggregation, storage, and web interface to the monitoring data collected from your Tableau Server installation. For production use, the machine you install Resource Monitoring Tool on should meet or exceed the minimum hardware recommendations. For more details, see [Minimum Hardware Requirements and Recommendations for Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/en-us/rmt-min-hardware-req.htm).

### Pre-Installation Checklist for Resource Monitoring Tool

Before you install Resource Monitoring Tool, review these action items and complete any necessary steps: [Pre-Installation Checklist - Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/en-us/rmt-install-checklist.htm)

## Upgrading Resource Monitoring Tool

For instructions on how to upgrade Resource Monitoring Tool, see [Upgrading Resource Monitoring Tool](https://help.tableau.com/current/server/en-us/rmt-admin-upgrade.htm).

## Troubleshoot

Be sure to check our [Troubleshoot Tableau Resource Monitoring Tool Issues](https://help.tableau.com/current/server/en-us/rmt-faq.htm) for answers to common questions before contacting support.

## Other articles in this section