---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 94e38afb93c4e790f7c3822155110d53c035b6f6b2a8e437e87454f63c7bb422
title: Getting Started with Tableau Content Migration Tool
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/cmt-getting-started.md
canonical_url: https://help.tableau.com/current/online/en-us/cmt-getting-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fcab7fbdcfdf0cc76640a6a8937408644e24842e0b32e2fc89a61e9703d80500
description: Get started with the Content Migration Tool, including requirements and compatibility.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Getting Started with Tableau Content Migration Tool

This article will help you get started with the Tableau Content Migration Tool. It contains links to other articles about information you need to prepare before installing the Content Migration Tool, and steps to design a migration plan and upgrade existing installations.

## Pre-installation

### Installation requirements

The Content Migration Tool can only be installed on Windows operating systems. Before installing, you must be able to connect to the Tableau source site (the site you are migrating from) and the destination site (the site you are migrating to) from the computer where Content Migration Tool is installed. Both the source and destination sites must have a valid [Advanced Management](https://help.tableau.com/current/online/en-us/itm_intro.htm) license. For more information about installing and upgrading Content Migration Tool, see [Install Tableau Content Migration Tool](https://help.tableau.com/current/online/en-us/cmt-install.htm).

### Compatibility with Tableau Cloud

Content Migration Tool version 2022.2.1 and later support content migration for all Tableau Cloud deployments. We recommend installing the most recent version from the [Tableau Advanced Management](https://www.tableau.com/support/releases/advanced-management) downloads page to take advantage of the latest features and fixes.

### Compatibility with Tableau Server

The Content Migration Tool supports content migration for Tableau Server versions 2019.3 and later.

The table lists compatible versions of Tableau Server based on the installed version of Content Migration Tool.

 
| CMT Version | Tableau Server Version |
| --- | --- |
| 2025.2x | 2023.3x - 2025.1.x |
| 2025.1x | 2023.3x - 2025.1.x |
| 2024.3x | 2022.3x - 2024.2.x |
| 2024.2x | 2022.3x - 2024.2.x |
| 2024.1x | 2022.1x - 2024.1.x |
| 2023.3.x | 2021.4.x - 2023.3.x |
| 2023.2.x | 2021.3.x - 2023.2.x |
| 2023.1.x | 2021.2.x - 2023.1.x |
| 2022.4.x | 2021.1.x - 2022.4.x |
| 2022.3.x | 2020.4.x - 2022.3.x |
| 2022.2.x | 2020.3.x - 2022.2.x |
| 2022.1.x | 2020.2.x - 2022.1.x |
| 2021.4.x | 2020.1.x - 2021.4.x |
| 2021.3.x | 2019.4.x - 2021.3.x |
| 2021.2.x | 2019.3.x - 2021.2.x |
| 2021.1.x | 2019.3.x - 2021.1.x |
| 2020.4.x | 2019.3.x - 2020.4.x |
| 2020.3.x | 2019.3.x - 2020.3.x |

**Note:** If you have a Tableau Server deployment, you can migrate content between projects on a Tableau Server installation and a Tableau Cloud site. Both sites must have a valid Advanced Management license.

### Compatibility with Tableau content

The Content Migration Tool supports migrating workbooks and published data sources saved in the eight most recent versions of Tableau. While you can migrate existing data sources, only data sources that use the connection types in the table below can be changed and modified during migration. For more information, see Data Source Transformations in [Migration Plans: Workbooks](https://help.tableau.com/current/online/en-us/cmt-plan_workbooks.htm) and [Migration Plans: Published Data Sources](https://help.tableau.com/current/online/en-us/cmt-plan_datasources.htm).

<table style="width: 100%;">
                    <colgroup><col>
                    <col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p>Actian Matrix</p>
                                <p>Actian Vectorwise</p>
                                <p>Amazon Athena</p>
                                <p>Amazon Aurora</p>
                                <p>Amazon EMR</p>
                                <p>Amazon Redshift</p>
                                <p>Apache Drill</p>
                                <p>Aster Database</p>
                                <p>Box</p>
                                <p>Cloudera Hadoop</p>
                                <p>Delimited Text File</p>
                                <p>EXASOL</p>
                                <p>Firebird</p>
                                <p>Google Analytics</p>
                                <p>Google BigQuery</p>
                                <p>Google Cloud SQL</p>
                            </td>
                            <td>
                                <p>Google Drive</p>
                                <p>HortonWorks Hadoop Hive</p>
                                <p>HP Vertica</p>
                                <p>IBM DB2</p>
                                <p>IBM Netezza</p>
                                <p>Map R Hadoop Hive</p>
                                <p>Microsoft Access</p>
                                <p>Microsoft Analysis Services</p>
                                <p>Microsoft Excel</p>
                                <p>Microsoft Excel Direct</p>
                                <p>Microsoft OneDrive</p>
                                <p>Microsoft SQL Server</p>
                                <p>MySQL</p>
                                <p>OData</p>
                                <p>Oracle</p>
                                <p>Oracle Essbase</p>
                            </td>
                            <td>
                                <p>Pivotal Greenplum  Database</p>
                                <p>PostgreSQL</p>
                                <p>Progress OpenEdge</p>
                                <p>Salesforce</p>
                                <p>SAP HANA</p>
                                <p>SAP Sybase ASE</p>
                                <p>SAP Sybase IQ</p>
                                <p>Snowflake</p>
                                <p>Spark SQL</p>
                                <p>Statistical File</p>
                                <p>Tableau Extract</p>
                                <p>Tableau Published Data Source</p>
                                <p>Teradata</p>
                                <p>Text File</p>
                                <p>Web Data Connector</p>
                                <p>Other Databases (ODBC)</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Post-installation

### Limitations when migrating content

Before you start, make sure you understand the limitations when migrating content using the Content Migration Tool. For more information, see [Migration Limitations](https://help.tableau.com/current/online/en-us/cmt-migration_limitations.htm).

### Create a migration plan

The Content Migration Tool walks you through migrating content across projects on a single site, to a new site on the same Tableau Server instance, and to sites that exist on different Tableau Server instances. The plan you create can be saved and used again for future migrations. For more information, see [Migration Plan Overview](https://help.tableau.com/current/online/en-us/cmt-depl_plan_overview.htm).