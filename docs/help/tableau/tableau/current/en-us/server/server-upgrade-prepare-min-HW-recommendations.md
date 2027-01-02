---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 654578a06699d7789da33f2911101f74c4d28e3bc217d873b10a6f39f90b56dd
title: Server Upgrade - Minimum Hardware Recommendations
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/server-upgrade-prepare-min-HW-recommendations.md
canonical_url: https://help.tableau.com/current/server/en-us/server-upgrade-prepare-min-HW-recommendations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e1bb10baee75e25e3b0edd4ec11fa0f4f72ea02f30b61e948fc734e9b502be6
description: Review minimum hardware recommendations before a Tableau Server upgrade.
---
[Skip to main content](#main-content)

# Server Upgrade - Minimum Hardware Recommendations

For production use, the computer on which you upgrade Tableau Server should meet or exceed the minimum hardware recommendations. These recommendations are general. Actual system needs for Tableau Server installations can vary based on many factors, including number of users and the number and size of extracts. If the Setup program determines that your computer does not meet the following recommendations, you will get a warning, but you can continue with the setup process. The minimum recommendations listed here are intended as general guidance. However the recommendations for your environment may vary. For more information, see the [Hardware recommendations section](https://help.tableau.com/current/server/en-us/server_baseline_config.htm#hardware-recommendations) of the [Recommended Baseline Configurations](https://help.tableau.com/current/server/en-us/server_baseline_config.htm) topic.

<table class="table--plain">
                    <colgroup><col>
                    <col style="width: 214px;">
                    <col>
                    <col>
                    <col>
                    </colgroup><thead>
                        <tr class="TableStyle-Basic-Border-Head-Header1">
                            <th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">
                                <p><i>Install Type</i>
                                </p>
                            </th>
                            <th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">
                                <p><i>Processor</i>
                                </p>
                            </th>
                            <th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">
                                <p><i>CPU</i>
                                </p>
                            </th>
                            <th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">
                                <p><i>RAM</i>
                                </p>
                            </th>
                            <th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">
                                <p><i>Free Disk Space</i>
                                </p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">
                                <p>Single node</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <ul>
                                    <li>64-bit (x86_64 chipsets)</li>
                                    <li>Must support SSE4.2 and POPCNT instruction sets</li>
                                    <li>ARM-based processors are not supported</li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p>8 cores (16 vCPUs), 2.0 GHz or higher</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p>Version 2022.3 and later:</p>
                                <ul>
                                    <li>128 GB </li>
                                </ul>
                                <p>Version 2021.4.0 to version 2022.1.x:</p>
                                <ul>
                                    <li>64 GB </li>
                                </ul>
                                <p>Version 2021.3.x and earlier:</p>
                                <ul>
                                    <li>32 GB </li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>50 GB</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">If you are adding Tableau Prep Conductor to your Tableau Server installation, we recommend you add a second node and dedicate this to running Tableau Server Prep Conductor.  This node should have a minimum of 4  cores (8 vCPUs), and 16 GB of RAM.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Recommended swap memory: Windows default page file setting. </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                <p>Multi-node and enterprise deployments</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1" colspan="4">
                                <p colspan="4">Contact Tableau for technical guidance.</p>
                                <p>Nodes must meet or exceed the minimum hardware recommendations, except:</p>
                                <ul>
                                    <li>
                                        <p>Dedicated Backgrounder nodes running up to two instances of backgrounder, where 4 cores may be acceptable.</p>
                                    </li>
                                    <li>
                                        <p>Dedicated node for Tableau Prep Conductor: Minimum of 4  cores (8 vCPUs), and 16 GB of RAM.</p>
                                    </li>
                                    <li>
                                        <p>Dedicated node for Independent Gateway: Minimum of 2  cores (4 vCPUs), 8 GB of RAM, and 100 GB free disk space.</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>

**Important:** The disk space requirement cannot be checked until you initialize TSM.

- Free disk space is calculated after the Tableau Server Setup program is unzipped. The Setup program uses about 1 GB of space. You may need to allocate additional disk space depending on various factors like whether you will be using extracts.
- **Network attached storage space requirements for External File Store:** If you are planning to configure [Tableau Server with External File Store](https://help.tableau.com/current/server/en-us/server_external_filestore_storage.htm), you will need to estimate the amount of storage space to dedicate on your network attached storage.
    
    Estimating the storage size: You must take into account the amount of storage needed for publishing and refreshing extracts. In addition, you must also take into account the repository backup size unless you specifically choose the option to do your repository backup separately as described in the [Option 2: Back up repository separately](https://help.tableau.com/current/server/en-us/server_external_filestore_storage_backup_restore.htm#backup-repository-separately) topic.
    
    - Extracts:
        - Consider the number of extracts that will be published to Tableau Server and the size of each extract. Test your needs by publishing several extracts to Tableau Server, and then checking the disk space used. You can use this amount of disk space to help you figure out how many extracts will be published to Tableau Server over time as well as how each existing extract will increase in size.
        - Consider the space needed by the temp directory during an extract refresh. The temp directory, which is where an extract is stored to during a refresh, may require up to three times the final file size of the extract.
    - Repository Backup:
        - To obtain an estimate of the repository data, check the size of `<data directory>/pgsql/data/base` directory.
        - To obtain the exact size of the repository data, open the backup file and use the size of the `workgroup.pg_dump` file.
- Core count is based on "physical" cores. Physical cores can represent actual server hardware or cores on a virtual machine (VM). Hyper-threading is ignored for the purposes of counting cores.
- RAM shown is the minimum recommended for a single-node installation. Your installation may function better with more RAM, depending on activity, number of users, and background jobs, for example.

To see the full list of recommendations and to see the minimum requirements, see [Minimum Hardware Requirements and Recommendations for Tableau Server](https://help.tableau.com/current/server/en-us/server_hardware_min.htm). For hardware specifications Tableau uses internally for testing scalability, see [Hardware recommendations for production installations](https://help.tableau.com/current/server/en-us/server_baseline_config.htm#Hardware).

For hardware recommendations for Tableau Server in the cloud, see the following:

- [Selecting an AWS Instance Type and Size](https://help.tableau.com/current/server/en-us/ts_aws_virtual_machine_selection.htm)
- [Selecting a Google Compute Engine Virtual Machine Type and Size](https://help.tableau.com/current/server/en-us/ts_gcp_virtual_machine_selection.htm)
- [Selecting a Microsoft Azure Virtual Machine Type and Size](https://help.tableau.com/current/server/en-us/ts_azure_virtual_machine_selection.htm)

## Determining Computer Hardware

To determine how many physical cores a computer has, the Tableau Server setup program queries the operating system. To view hardware information that the setup program detected on your computer, open the `tabadmin.log` file in the following folder on the computer where you are installing Tableau Server:

<install directory>\\ProgramData\\Tableau\\Tableau Server\\logs\\tabadmin.log

In the `tabadmin.log` file, look for lines similar to the following. These lines provide information about the physical and logical cores that the setup program detected and that it used to determine the core count that is being used for licensing.

2015-04-09 14:22:29.533 -0700\_DEBUG\_10.36.2.32:<machine name>\_:\_pid=21488\_0x2cd83560\_\_user=\_\_request=\_\_ Running hardware check

2015-04-09 14:22:29.713 -0700\_DEBUG\_10.36.2.32:<machine name>\_:\_pid=21488\_0x2cd83560\_\_user=\_\_request=\_\_ Detected 12 cores and 34281857024 bytes of memory

2015-04-09 14:22:29.716 -0700\_DEBUG\_10.36.2.32:<machine name>\_:\_pid=21488\_0x2cd83560\_\_user=\_\_request=\_\_ Hardware meets recommended specifications. Default values will be used.

### Manually determining the number of cores on your computer

**Note:** This procedure replaces an older process for determining number of cores using WMIC which has been deprecated by Microsoft.

To manually determine how many physical cores your server has, you can use Powershell. This is useful if you do not know whether your computer will meet the minimum hardware requirements for installing Tableau Server.

1. Open Powershell.
2. Enter the following command, which lists the logical processors as well as the physical cores:
    
    Get-CimInstance -ClassName Win32\_Processor | Select-Object DeviceID, NumberOfCores, NumberOfLogicalProcessors
    
    ![A command prompt window displays the device ID and number of cores for a computer's CPU.](/tableau/current/en-us/server/en-us/Img/server_hardware_cores-powershell.jpg)
    
    In this above example, the server has a total of 18 physical cores, resulting in 36 logical cores.

Continue to [Server Upgrade - Review What's Changed](https://help.tableau.com/current/server/en-us/server-upgrade-prepare-whats-changed.htm).