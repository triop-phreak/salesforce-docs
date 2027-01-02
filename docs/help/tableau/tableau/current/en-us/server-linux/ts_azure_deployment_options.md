---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c9474b4dc2c3885d6113ee18593fe742cfbae6f74131db77414429021231c889
title: Tableau Server on Microsoft Azure deployment options
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/ts_azure_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/ts_azure_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 66a315438365cbf61b13c01fd5a3c40e2580d065b4f0fa23baf190b2948243e9
description: Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated
---
[Skip to main content](#main-content)

# Tableau Server on Microsoft Azure deployment options

## This is archived content

Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated.

For the latest Tableau Server deployment content, see the [Deploy](https://help.tableau.com/current/server-linux/en-us/install.htm) section of Tableau Server help.

For those customers who have access, we recommend Tableau Cloud. For more details, see:

- [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-us/emg_intro.htm)
- [Tableau Cloud Trial for Admin](https://help.tableau.com/current/server-linux/en-us/install.htm)
- [Tableau Cloud: Get Started for Admin](https://www.tableau.com/learn/get-started/online-admin)

## Introduction

You can deploy Tableau Server on Microsoft Azure – by self-deploying, using the Azure Quick Start to deploy on a single VM running Linux, or through a preconfigured deployment on an Azure Marketplace VM. The following table shows the differences between each option.

<table style="max-width: 100%;" class="simple-table">
                    <colgroup><col>
                    <col>
                    <col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>Tableau Server</th>
                            <th style="text-align: center;">Azure VM Self-Deployment</th>
                            <th style="text-align: center;">Azure Quick Start</th>
                            <th style="text-align: center;">Azure Marketplace VM</th>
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
                            <td>Upgrade Tableau without replacing the VM</td>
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
                            <td>Install on Linux</td>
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
                            <td>Install on Windows</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/redx.png" alt="Red X icon.">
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
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="Checkmark icon indicating success.">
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
                    </tbody>
                </table>

Each of the deployment options are described in more detail below:

- **Self-Deploy to Azure VM** - Provides the most flexibility and options to customize Tableau Server to your environment. If you are launching a system that will only run for a short period of time (i.e., for testing or evaluation purposes) use the Tableau Server on Azure Marketplace VM instead.
    
    Self-deployment of Tableau Server to an Azure VM is recommended for development, test, and production environments that start simple but may need to scale later.
    
    For more information about self-deployment, see [Self-Deploy a Single Tableau Server on Microsoft Azure](https://help.tableau.com/current/server-linux/en-us/ts_azure_single_server.htm). For more information about deploying in a distributed environment, see [Self-Deploy Tableau Server on Microsoft Azure in a Distributed Environment](https://help.tableau.com/current/server-linux/en-us/ts_azure_multiple_server.htm).
- **Tableau Server on Azure Quick Start** – Installs Tableau Server using an Azure Resource Manager template on a standalone Azure VM running CentOS, Redhat Enterprise Linux (RHEL), or Ubuntu Server, with all required infrastructure elements. This deployment strategy allows you to go live quickly and limit your overall costs.
    
    The Tableau Server on Azure Quick Start is recommended for development, test, and production environments that start simple but may need to scale-up or scale-out later. You can use your own license (BYOL) or [contact sales](https://www.tableau.com/en-us/about/contact#contact_sales) for a product key. You can upgrade Tableau Server without having to replace your VM. For more information about installing Tableau Server using the Quick Start, see [Tableau Server Linux Single Node](https://azure.microsoft.com/en-us/resources/templates/tableau-server-single-node/) at the Microsoft website.
- **Azure Marketplace VM** – One of the fastest ways to get Tableau Server up and running on Microsoft Azure, based on a pre-configured Server image, is through the Azure Marketplace. This option installs Tableau Server on an Azure VM running Windows. Tableau Server in Azure Marketplace is only available through a bring your own license (BYOL) model. After Tableau Server is up-and-running on the Azure VM, you can purchase a Tableau Server license and activate the associated product key. The Tableau Server Azure Marketplace VMs are recommended for quick testing and proof-of-concept environments only.
    
    To install an Azure Marketplace VM
    
    1. Go to the Azure Portal Marketplace and search for “Tableau Server”.
    2. Select Tableau Server and “Create” the image.
    3. Enter your subscription information and choose a resource group and a deployment location.
    4. Select your Virtual Machine size.
    5. Configure optional features such as your disk type, storage account, subnet, etc.
    6. Validate your Server configuration.
    7. Deploy your Tableau Server.

For more information about Tableau Server licensing options, see [Licensing Overview](https://help.tableau.com/current/server-linux/en-us/license_server_overview.htm).