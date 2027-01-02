---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1c04bc6e820a7cec79de318d1a8347afc8e1d0784e306532625c7aac9b33e424
title: Tableau Server on the Google Cloud Platform deployment options
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/ts_gcp_deployment_options.md
canonical_url: https://help.tableau.com/current/server/en-us/ts_gcp_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b2fa2fe4a91f9d9ced4cf3a60007bdfd6631a3df4ada9bb46fd4352895e71005
description: Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated
---
[Skip to main content](#main-content)

# Tableau Server on the Google Cloud Platform deployment options

## This is archived content

Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated.

For the latest Tableau Server deployment content, see the [Deploy](https://help.tableau.com/current/server/en-us/install.htm) section of Tableau Server help.

For those customers who have access, we recommend Tableau Cloud. For more details, see:

- [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-us/emg_intro.htm)
- [Tableau Cloud Trial for Admin](https://help.tableau.com/current/server-linux/en-us/install.htm)
- [Tableau Cloud: Get Started for Admin](https://www.tableau.com/learn/get-started/online-admin)

## Introduction

You can deploy Tableau Server on a Google Compute Engine (GCE) virtual machine (VM). A Tableau Server deployment on GCE supports the following:

<table style="max-width: 100%;" class="simple-table">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>Tableau Server</th>
                            <th style="text-align: center;">Google Compute Engine VM Self-Deployment</th>
                        </tr>
                        <tr>
                            <td>Production ready</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                        </tr>
                        <tr>
                            <td>Upgrade Tableau without replacing the VM</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                        </tr>
                        <tr>
                            <td>Install on Linux</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                        </tr>
                        <tr>
                            <td>Install on Windows</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                        </tr>
                        <tr>
                            <td>Scale-up</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                        </tr>
                        <tr>
                            <td>Scale-out (add nodes)</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                        </tr>
                        <tr>
                            <td>Active Directory support</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                        </tr>
                        <tr>
                            <td>BYOL license</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                        </tr>
                    </tbody>
                </table>

The self-deployment option is described in more detail below:

- **Self-Deploy to Google Compute Engine VM** - Provides the most flexibility and options to customize Tableau Server to your environment.
    
    Self-deployment of Tableau Server on a Google Compute Engine VM is recommended for development, test, and production environments that start simple but may need to scale later.
    
    For more information about self-deployment, see [Self-Deploy a Single Tableau Server on the Google Cloud Platform](https://help.tableau.com/current/server/en-us/ts_gcp_single_server.htm). For more information about deploying in a distributed environment, see [Self-Deploy Tableau Server on the Google Cloud Platform in a Distributed Environment](https://help.tableau.com/current/server/en-us/ts_gcp_multiple_server.htm).

For more information about Tableau Server licensing options, see [Licensing Overview](https://help.tableau.com/current/server/en-us/license_server_overview.htm).