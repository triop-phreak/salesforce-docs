---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 946179793ffd40aad057b0a19a65413b5e3a473f65f249a7bd674d5543ec591d
title: Tableau Server on AWS deployment options
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/ts_aws_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/ts_aws_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 25fda58600b47199ac89b3ed734a8a599181a12baffc7251760afd27bb6fe669
description: Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated
---
[Skip to main content](#main-content)

# Tableau Server on AWS deployment options

## This is archived content

Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated.

For the latest Tableau Server deployment content, see the [Deploy](https://help.tableau.com/current/server-linux/en-us/install.htm) section of Tableau Server help.

For those customers who have access, we recommend Tableau Cloud. For more details, see:

- [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-us/emg_intro.htm)
- [Tableau Cloud Trial for Admin](https://help.tableau.com/current/server-linux/en-us/install.htm)
- [Tableau Cloud: Get Started for Admin](https://www.tableau.com/learn/get-started/online-admin)

## Introduction

You can self-deploy Tableau Server on an Amazon EC2 instance that you provision, deploy Tableau Server using the AWS CloudFormation templates in the Tableau Server on AWS Quick Start, or deploy Tableau Server on AWS using an AWS CloudFormation template in the AWS Marketplace. The following table shows the differences between each option.

<table style="max-width: 100%;" class="simple-table">
                    <colgroup><col>
                    <col>
                    <col>
                    <col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>Tableau Server</th>
                            <th style="text-align: center;">AWS Self-Deployment</th>
                            <th style="text-align: center;">AWS Quick Start</th>
                            <th style="text-align: center;">AWS Marketplace</th>
                        </tr>
                        <tr>
                            <td>Production ready</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/redx.png" alt="Red X icon.">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/redx.png" alt="Red X icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>Upgradable</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                        </tr>
                        <tr>
                            <td>Install on Linux</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                        </tr>
                        <tr>
                            <td>Install on Windows</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                        </tr>
                        <tr>
                            <td>Scale-up</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                        </tr>
                        <tr>
                            <td>Scale-out (add nodes)</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/redx.png" alt="Red X icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>Active Directory support</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/redx.png" alt="Red X icon.">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/redx.png" alt="Red X icon.">
                            </td>
                        </tr>
                        <tr>
                            <td>BYOL license</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                        </tr>
                        <tr>
                            <td>Supports latest version of Tableau</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                        </tr>
                    </tbody>
                </table>

Each of the deployment options are described in more detail below:

- **Self-Deploy to an Amazon EC2 Instance** – Provides the most flexibility and options to customize Tableau Server to your environment. If you want to quickly launch a system use the Tableau Server on AWS Quick Start or the Tableau Server (BYOL) offering in AWS Marketplace instead.
    
    Self-deployment of Tableau Server to an Amazon EC2 instance is recommended for development, test, and production environments that start simple but may need to scale-up or scale-out later. You can upgrade Tableau Server without having to replace your VM.
    
    For more information about self-deployment, see [Self-Deploy a Single Tableau Server on AWS](https://help.tableau.com/current/server-linux/en-us/ts_aws_single_server.htm). For more information about deploying in a distributed environment, see [Self-Deploy Tableau Server on AWS in a Distributed Environment](https://help.tableau.com/current/server-linux/en-us/ts_aws_multiple_server.htm).
- **Tableau Server on AWS Quick Start** – Installs Tableau Server on a standalone Amazon EC2 instance or on a cluster of standalone Amazon EC2 instances running Microsoft Windows Server, CentOS, or Ubuntu Server using an AWS CloudFormation template. This deployment strategy allows you to go live quickly and limit your overall costs.
    
    The Tableau Server on AWS Quick Start is recommended for development, test, and production environments that start simple but may need to scale-up or scale-out later. You can use your own license (BYOL) or [contact sales](https://www.tableau.com/en-us/about/contact#contact_sales) for a product key. You can upgrade Tableau Server without having to replace your VM. For more information about installing Tableau Server using the Quick Start, see the [Tableau Server on AWS Quick Start](https://aws.amazon.com/quickstart/architecture/tableau-server/).
    
    For other, specialized Tableau Server on AWS Quick Starts, see:
    
    - [Cloud Analytics Modernization on AWS Quick Start: End-to-End Cloud Analystics with Tableau Server](https://aws.amazon.com/quickstart/architecture/informatica-tableau-analytics/)
    - [Tableau Server on AWS for Healthcare Quick Start: Tableau Server on AWS for HIPAA Workloads](https://aws.amazon.com/quickstart/architecture/tableau-server-healthcare/)
- **Tableau Server (BYOL) in AWS Marketplace** –Installs a single-node instance of Tableau Server (BYOL) on AWS in just a few clicks. This solution uses AWS CloudFormation scripts that deploy Tableau Server at launch, to better align with how the AWS Quick Starts work today and to ensure a uniform customer experience.
    
    You can [contact sales](https://www.tableau.com/en-us/about/contact#contact_sales) for a product key or, after Tableau Server is up-and-running on the Amazon EC2 instance, you can purchase a Tableau Server license and activate the associated product key. For more information about AWS Marketplace, see the [AWS Marketplace](https://aws.amazon.com/marketplace/seller-profile?id=0ef849c5-c2fa-4699-9f67-c47555e148a5). The Tableau Server AWS Marketplace offerings have the following limitations:
    
    - Single machine, scale-up (vertical scaling) only.
    - No Active Directory. Local authentication only. If you need Active Directory authentication, see [Self-Deploy a Single Tableau Server on AWS](https://help.tableau.com/current/server-linux/en-us/ts_aws_single_server.htm).
    - May be deployed to a specific set of optimal Amazon EC2 instance types and sizes.
    - Supports Windows and Linux.
    - Supports the latest versions of Tableau.
    - Upgrade Tableau Server without having to replace your VM.

For more information about licensing options for Tableau Server, see [Licensing Overview](https://help.tableau.com/current/server-linux/en-us/license_server_overview.htm).