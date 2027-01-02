---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4856c8289177578326b575052ab08c54e4697e2185b5c9fc8ea93416c6c5c755
title: About Tableau Server and the pgvector extension in PostgreSQL
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/server_repository_pgvector.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/server_repository_pgvector.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c318d2d4b46d02201bae8a28e2acfba053289578a358c483d956342a571d1ea5
description: Upgrade Tableau Server with an external repository for a new major PostgreSQL version.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# About Tableau Server and the pgvector extension in PostgreSQL

Beginning with version 2026.3.0, Tableau Server installs services that require an open-source PostgreSQL extension called the pgvector extension. This extension must be installed at the operating system level of the computer running PostgreSQL, and, if present, is enabled in PostgreSQ by the Tableau Administration Service during install or upgrade. This topic outlines what steps, if any, you need to take when installing or upgrading Tableau Server.

## General guidelines for installing or upgrading Tableau Server

In most install or upgrade scenarios, no extra steps or actions are required. The only time you will need to take special actions are:

- Fresh installs or upgrades with external repositories that use Azure or a standalone PostgreSQL installation for the external repository:
    
    - Using Azure for the external repository
        
        If using Azure, you need to make sure the pgvector extension is available at the operationg system level and accessible to the PostgreSQL server’s allowlist before installing Tableau Server. For more information, see the documentation in the [pgvector open source GitHub repository](https://github.com/pgvector/pgvector) and the Azure documentation for more details.
        
        or
    - Using a stand-alone instance of PostreSQL for the external repository
        
        If using a standalone external repository, the steps depend on what type and version of PostgreSQL you have. Consult the documentation for your particular flavor of PostgreSQL and the documentation in the [pgvector open source GitHub repository](https://github.com/pgvector/pgvector).

All other install and upgrade scenarios need no extra steps. Follow the normal steps for your enterprise:

- [Install and Configure Tableau Server](https://help.tableau.com/current/server-linux/en-us/install_config_top.htm),
- [Install Tableau Server with External PostgreSQL Repository](https://help.tableau.com/current/server-linux/en-us/server_external_repo_new_install.htm)
- [Upgrade Tableau Server Overview](https://help.tableau.com/current/server-linux/en-us/upgrade.htm)
- [Upgrade Tableau Server with External Repository for a New Major Version of PostgreSQL](https://help.tableau.com/current/server-linux/en-us/server_external_repo_upgrade_postgres.htm)

## Product Compatibility

The table below lists the version of PostgreSQL that is supported with Tableau Server. Use this table to determine the version of PostgreSQL to install for your External Repository.

**Note:** The maximum compatibility version for any Tableau Server version is the minimum major version or any minor update to that. For example, if the PostgreSQL minimum compatible version is 17.7, the maximum compatible version is 17.x where <x> is equal to or higher than 7.

<table style="width: 100%;" class="simple-table">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>Tableau Server versions</th>
                            <th>PostgreSQL&nbsp;minimum compatible versions</th>
                        </tr>
                        <tr>
                            <td>
                                <p>2022.3.0 - 2022.3.7</p>
                                <p>2023.1.0 - 2023.1.4</p>
                            </td>
                            <td>13.7</td>
                        </tr>
                        <tr>
                            <td>
                        2022.1.17 - 2022.1.19<p>2022.3.8 - 2022.3.19</p><p>2023.1.5 - 2023.1.15</p><p>2023.3.0 - 2023.3.8</p></td>
                            <td>13.11</td>
                        </tr>
                        <tr>
                            <td>2022.3.20 - 2022.3.x<p>2023.1.16 - 2023.1.x</p><p>2023.3.9 - 2023.3.x</p></td>
                            <td>13.14</td>
                        </tr>
                        <tr>
                            <td>2024.0 - 2024.2.8</td>
                            <td>15.6</td>
                        </tr>
                        <tr>
                            <td>
                        2024.2.9 - 2024.2.13
                        <p>2025.1.0 - 2025.1.6</p></td>
                            <td>15.10</td>
                        </tr>
                        <tr>
                            <td>
                        
                        2024.2.14 - 2024.2.16                         <p>2025.1.7 - 2025.1.9                        </p></td>
                            <td>15.13</td>
                        </tr>
                        <tr>
                            <td>
                                <p>2024.2.17</p>
                                <p>2025.1.10</p>
                                <p>2025.3 - 2025.3.5</p>
                            </td>
                            <td>15.14</td>
                        </tr>
                        <tr>
                            <td>2025.3.6</td>
                            <td>15.16</td>
                        </tr>
                        <tr>
                            <td>
                                <p>2026.2.x - 2026.3.x</p>
                            </td>
                            <td>17.7</td>
                        </tr>
                    </tbody>
                </table>

## Who can do this

Tableau Server Administrators can upgrade and configure Tableau Server.