---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0ec1a909bf77bb93b6bcdc378cd08b13b67f043e4806ce8c185ab97fba4261af
title: Selecting a Microsoft Azure Virtual Machine Type and Size
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/ts_azure_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/ts_azure_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cda744437ab3003ac1e0ac2519197da0d7f9f0d473f06f8edc543cd979abf95e
description: Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated
---
[Skip to main content](#main-content)

# Selecting a Microsoft Azure Virtual Machine Type and Size

## This is archived content

Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated.

For the latest Tableau Server deployment content, see the [Deploy](https://help.tableau.com/current/server-linux/en-us/install.htm) section of Tableau Server help.

For those customers who have access, we recommend Tableau Cloud. For more details, see:

- [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-us/emg_intro.htm)
- [Tableau Cloud Trial for Admin](https://help.tableau.com/current/server-linux/en-us/install.htm)
- [Tableau Cloud: Get Started for Admin](https://www.tableau.com/learn/get-started/online-admin)

## Introduction

Microsoft Azure offers many types of VM images in various sizes. Choosing the right VM image for your workload is an important factor for a successful Tableau Server deployment. You can choose from a wide range of Microsoft Azure VM images. For a complete list of all available VM image types and sizes, see [Virtual Machine series](https://azure.microsoft.com/en-us/pricing/details/virtual-machines/series/) at the Microsoft Azure website.

It is important to select an image that can run Tableau Server. The VM image must meet the Tableau Server [hardware guidelines](http://www.tableau.com/products/techspecs#server) (a minimum of 8 cores and 128 GB of RAM). We recommend that you choose an instance that supports Azure [premium storage](https://docs.microsoft.com/en-us/azure/storage/common/storage-premium-storage).

At minimum, a 64-bit Tableau Server requires a 4-core CPU (the equivalent of 8 Azure vCPUs) and 64 GB RAM. However, a total of 8 CPU cores (16 Azure vCPUs) and 128 GB RAM are strongly recommended for a single production Microsoft Azure VM.

## Typical VM types and sizes for development, test, and production environments

- D Series – D13, D14, D16
- DS Series – DS13, DS14

**Note:** We recommend that you use the DS series VMs with Premium Storage, which is best for database and other high performance applications. Typically, the D16s\_v3 or DS13\_V2 instances are a good choice. For testing and proof-of-concept purposes, you may find a virtual machine with only four cores acceptable (such as the DS13\_V2).

Use two or three disks in RAID 0 configuration in order to get enough input/output operations per second (IOPS) on a single volume to provide high disk throughput. Two disks striped as a single volume provides good enough performance for an additional node not hosting repo. If you are running Tableau Server on a single computer, use three drives striped as a single volume (RAID 0) to provide enhanced disk performance, since more disk operations will happen on that computer.

## Recommended specifications for a single production instance

<table style="max-width: 100%;" class="simple-table">
                    <colgroup><col>
                    
                    <col>
                    
                    <col class="TableStyle-Basic-Border-Column-Column1">
                                        <col class="TableStyle-Basic-Border-Column-Column1">
                                        <col class="TableStyle-Basic-Border-Column-Column1">
                                        <col class="TableStyle-Basic-Border-Column-Column1">
                                        <col class="TableStyle-Basic-Border-Column-Column1">
                                        <col class="TableStyle-Basic-Border-Column-Column1">
                                        <col class="TableStyle-Basic-Border-Column-Column1">
                                        <col class="TableStyle-Basic-Border-Column-Column1">
                                        </colgroup><tbody>
                        <tr>
                            <th>Component/Resource</th>
                            <th colspan="10">Microsoft Azure</th>
                        </tr>
                        <tr>
                            <td>
                                <p>CPU</p>
                            </td>
                            <td colspan="10">
                                <p>16 vCPU cores</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Operating System</p>
                            </td>
                            <td colspan="10">
                                <div>
                                    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                                        <thead>
                                            <tr class="TableStyle-Basic-Border-Head-Header1">
                                                <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th>
                                                <th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2023.1.8+</th>
                                                <th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2023.3.0</th>
                                                <th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2023.3.1 - 2024.2.11</th>
                                                <th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2024.2.12+</th>
                                                <th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2025.1.x - 2025.3.0</th>
                                                <th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2025.3.1+ </th>
                                                <th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2026.2.x</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AlmaLinux 8.x</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                            </tr>
                                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AlmaLinux 9.x</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                            </tr>
                                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AlmaLinux 10.x</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                            </tr>
                                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Amazon Linux 2</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                            </tr>
                                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Amazon Linux 2023</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                            </tr>
                                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                            CentOS 7.9+<br>(not 8.x)
                        </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                            </tr>
                                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">CentOS Stream 8.x</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                            </tr>
                                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">CentOS Stream 9.x</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                            </tr>
                                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">CentOS Stream 10.x</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                            </tr>
                                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Oracle Linux 7.3+</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                            </tr>
                                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Oracle Linux 8.x</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                            </tr>
                                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Oracle Linux 9.x</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                            </tr>
                                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Oracle Linux 10.x</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                            </tr>
                                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">RHEL 7.3+</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                            </tr>
                                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">RHEL 8.3+</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                            </tr>
                                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">RHEL 9.x</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                            </tr>
                                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">RHEL 10.x</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                            </tr>
                                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Rocky Linux 8.x</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                            </tr>
                                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Rocky Linux 9.x</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                            </tr>
                                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Rocky Linux 10.x</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                            </tr>
                                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ubuntu 16.04 LTS</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                            </tr>
                                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ubuntu 18.04 LTS</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                            </tr>
                                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ubuntu 20.04 LTS</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                            </tr>
                                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ubuntu 22.04 LTS</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                            </tr>
                                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                                <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Ubuntu 24.04 LTS</td>
                                                <td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                                <td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                                <td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;">
                                                    <img src="https://help.tableau.com/current/server-linux/en-us/Img/greencheckmark.png" alt="">
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Memory</p>
                            </td>
                            <td colspan="10">
                                <p>128+ GB RAM (4GB RAM per vCPU)</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Storage</p>
                            </td>
                            <td colspan="10">
                                <p>Two volumes:</p>
                                <p>30-50 GiB volume for the operating system</p>
                                <p>100 GiB or larger volume for Tableau Server</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Storage type</p>
                            </td>
                            <td colspan="10">
                                <p>Premium Storage P20 (512GB)++ </p>
                                <p>For more information, see <a href="https://docs.microsoft.com/en-us/azure/storage/common/storage-premium-storage" target="_blank">High-performance Premium Storage and managed disks for VMs</a> at the Microsoft Azure website.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Disk latency</p>
                            </td>
                            <td colspan="10">
                                <p>Less than or equal to 20ms as measured by the <b>iostat</b> command in Linux.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>