---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1df1a3dfe0fbae1c0ae36378d5e879cf0b83179d84927ca349fe1c5986e9ef6c
title: Before you install...
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/requ.md
canonical_url: https://help.tableau.com/current/server/en-us/requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a19768434d6bbfacd18c60fda2e90385a3b032d8a69956c0f76604af9791bca
description: Understand requirements and recommendations before installing Tableau Server.
---
[Skip to main content](#main-content)

# Before you install...

**Note:** You can find additional information about technical specifications for Tableau Server on the Tableau web site, [here](http://www.tableau.com/products/techspecs#server "Tableau Server Tech Specs").

This topic includes requirements and recommendations that you must consider before you install Tableau Server into a production environment.

[Let Site Users Request Access to Content](https://help.tableau.com/current/server/en-us/Request_access.htm)- If you are new to Tableau Server, and you want to deploy it in your organization, we encourage you to deploy Tableau Server as a single server in a test environment first. The easiest way to do a single-server installation is to follow the steps in [Jump-start Installation](https://help.tableau.com/current/server/en-us/jumpstart.htm).
- If you are deploying Tableau Server in a distributed cluster, review [Distributed Requirements](https://help.tableau.com/current/server/en-us/distrib_requ.htm) in addition to the requirements and recommendations described in this topic.

## Validating your server deployment plan

Before you commit to installing a new Tableau Server deployment in your organization, be sure to carefully evaluate your options. For most organizations, Tableau Cloud will provide a more reliable, performant, and cost-effective analytics solution when compared to self-hosting Tableau Server. For information about the viability of Tableau Cloud for your organization, review this blog post, [Should I move my analytics to the cloud?](https://www.tableau.com/blog/should-i-move-my-analytics-cloud)

Already running Tableau Server and want to migrate to Tableau Cloud? See [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-us/emg_intro.htm).

## Hardware recommendations for production installations

The following list describes the _minimum_ hardware recommendations for a production use, single- node installation of Tableau Server:

**Important:** These recommendations are minimums and may not reflect the requirements for your installation and organization. For example, there are a number of factors that can impact disk space requirements, including whether or not you will be publishing extracts, flows, and the number of workbooks to Tableau Server. For more information on what might impact free disk space requirements, see [Disk Space Requirements](https://help.tableau.com/current/server/en-us/requ_diskspace.htm).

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

For public cloud deployments on Amazon Web Services and Google Cloud Platform, their “vCPU” is actually a CPU hyper-thread, and not a full CPU core. When sizing cloud instances, you will need twice as many vCPU as the Tableau Server CPU core requirements given (8 vCPU required for a minimum trial installation, 16 vCPU recommended for a single-node installation).

## Operating system requirements

The following 64-bit Microsoft Windows Server operating systems are supported

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                        <colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;">
                        <col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;">
                        <col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;">
                        <col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;">
                        </colgroup><thead>
                            <tr class="TableStyle-Basic-Border-Head-Header1">
                                <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th>
                                <th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th>
                                <th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.3.0</th>
                                <th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2026.3.1 -</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                    <img src="https://help.tableau.com/current/server/en-us/Img/greencheckmark.png" alt="">
                                </td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                    <img src="https://help.tableau.com/current/server/en-us/Img/greencheckmark.png" alt="">
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">
                                    <img src="https://help.tableau.com/current/server/en-us/Img/greencheckmark.png" alt="">
                                </td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                    <img src="https://help.tableau.com/current/server/en-us/Img/greencheckmark.png" alt="">
                                </td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                    <img src="https://help.tableau.com/current/server/en-us/Img/greencheckmark.png" alt="">
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">
                                    <img src="https://help.tableau.com/current/server/en-us/Img/greencheckmark.png" alt="">
                                </td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2022</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">Windows Server 2022 is <em>not </em>supported in versions older than 2023.3.1. </td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">
                                    <img src="https://help.tableau.com/current/server/en-us/Img/greencheckmark.png" alt="">
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">
                                    <img src="https://help.tableau.com/current/server/en-us/Img/greencheckmark.png" alt="">
                                </td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2025</td>
                                <td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;">Windows Server 2025 is <em>not </em>supported in versions older than  2026.3.1. </td>
                                <td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;">
                                    <img src="https://help.tableau.com/current/server/en-us/Img/greencheckmark.png" alt="">
                                </td>
                            </tr>
                        </tbody>
                    </table>

**Important:** There is a known issue with Microsoft Secure Time Seeding (STS) and Microsoft recommends this be _disabled_ on Windows Serger 2016, 2019, 2022, and 2025. It should be disabled by default on Windows Server 2025, but administrators should confirm this before installing Tableau Server. For more information, see the [Microsoft Windows Server documentation](https://learn.microsoft.com/en-us/troubleshoot/windows-server/active-directory/sts-recommendations-for-windows-server "external link to MS Windows Server troubleshooting docs").

All nodes in a multi-node cluster must have the same type of operating system and the same major version of that operating system. For example, all Windows Server 2022 nodes .

You cannot install a multi-node instance of Tableau Server on a combination of Linux and Windows nodes.

## Installation directory

By default, Tableau Server will install on the system drive. The drive where Windows is installed is the system drive. In most cases, the system drive is the C:\\ drive. In this default case, Tableau Server will install into the following directories:

- `C:\Program Files\Tableau\Tableau Server\packages`
- `C:\ProgramData\Tableau\Tableau Server`

Do not specify a symbolic link or a data directory location on a Network File System (NFS) volume.

### Non-default installation locations

Rather than install onto the system drive, some organization install applications on a separate drive. During setup (or with automated installation), you can specify a different installation location. If you select a different installation drive or folder location during setup, then the data directory for Tableau Server will install into the same path. This means that if you install to a non-default location, the default `` `C:\ProgramData\Tableau\Tableau Server` `` path will not be created.

When you install to a non-default location, you must take the following into consideration:

- You may need to configure Run As service account permissions manually. If you do not use the predefined local account, NetworkServices, as the Run As service account, then you will need to set permissions for the account that you will be using. You must set these permissions after you install Tableau Server. See [Verify Folder Permissions](https://help.tableau.com/current/server/en-us/runas_confirm_read_ex.htm).
- Log files are stored at `<installation path or drive>\data\tabsvc\logs`. The `` `C:\ProgramData\Tableau\Tableau Server`\data\tabsvc\logs `` path in a default installation is converted to `<installation path or drive>\data\tabsvc\logs`.
- You may need to specify the same location when you upgrade to newer versions of Tableau Server. For more information on upgrading, see [Upgrade Tableau Server Overview](https://help.tableau.com/current/server/en-us/upgrade.htm).
    
    **Note:**If you run Tableau Server on a VM, either locally, or in the cloud, be aware of the potential for complications related to licensing. This applies whether you are running Tableau Server as a standalone or in a cluster. If you are simply upgrading Tableau Server on the VM, you do not need to take any extra action related to licensing. If you plan to clone the VM to create either a new production or test environment to upgrade, you need to deactivate any Tableau Server licenses before cloning. If you do not do this, the new VM environment can end up with an untrusted license, and any attempts to upgrade will fail.
    
    To clone a VM, make sure the Tableau Server is unlicensed (all licenses are deactivated). After cloning the VM, activate the Tableau license on the cloned VM and proceed with the upgrade.
- When installing a multi-node instance of Tableau Server, the installation location (path) must be the same on every node.

## Tableau Prep Conductor

Tableau Prep Conductor is one of the process on Tableau Server. It runs a flow, checks connection credentials, and sends alerts if a flow fails. Tableau Prep Conductor leverages the scheduling and tracking functionality of Tableau Server so you can automate running flows to update the flow output instead of logging into Tableau Prep Builder to manually run individual flows as your data changes.

Tableau Prep Conductor is licensed separately and is available through the Data Management license. For more information on Tableau Prep Conductor licensing, see [License Data Management](https://help.tableau.com/current/server/en-us/dm_license.htm).

We recommend you enable Tableau Prep Conductor on a dedicated node. For more information:

- If you are installing a new Tableau Server, see [Step 1 (New Install): Install Tableau Server with Tableau Prep Conductor](https://help.tableau.com/current/server/en-us/prep_conductor_new_install.htm).
- If you are adding Tableau Prep Conductor to an existing installation of Tableau Server, see [Step 1 (Existing Install): Enable Tableau Prep Conductor](https://help.tableau.com/current/server/en-us/prep_conductor_add_to_existing_install.htm).

## Additional requirements

Make sure that your environment also meets the following additional requirements:

**Hostname**

- Tableau Server must be able to resolve the hosthame to an IP address either using the domain name server (DNS) or with a local host file on the computer running Tableau Server. By default, host files are stored at `\Windows\System32\Drivers\etc\hosts`.
- The hostname of the server must not change after you start Tableau Services Manager during the setup process. For example, this might happen if you use the cloud-init package to initialize a virtual machine, and you install Tableau Server on that virtual machine.
- Hostnames that include underscores (\_) are not supported by Tableau Server.

**DNS responsiveness**

Domain name servers configured for Tableau Server nodes must respond quickly and reliably to both A and AAAA record lookups for hostnames used during runtime resolution. This includes returning timely negative responses (for example, NXDOMAIN) when a hostname is not registered. Slow DNS responses or timeouts may cause connection and query delays.

**Static IP address**

The computer where you install Tableau Server must have a static IPv4 or IPv6 address.

If both IPv4 and IPv6 are enabled or multiple network cards (NICs) are being used, unexpected behavior can result. For more information, see the following:

- **For Tableau Server deployments running on Windows Server 2019:** Changes to Windows Server 2019 IPv6 configuration behavior can result in IPv6 taking precedence over IPv4. To verify IPv6 precedence, review the [Tableau Server IPs changed and not all TSM services are coming up correctly](https://help.salesforce.com/s/articleView?id=001474911&type=1) article in the Tableau Knowledge Base and update your computer settings.
- **When multiple NICs are being used:** In deployments where multiple NICs are used, review [Troubleshoot Inconsistent Process Status](https://help.tableau.com/current/server/en-us/trouble_inconsistent_process_status.htm) for best practices.

**Database drivers**

To connect to specific data sources, the computer where you install Tableau Server must have the correct database drivers installed. For more information, see [Database Drivers](https://help.tableau.com/current/server/en-us/dbdriver.htm).

**Available ports**

TSM and Tableau Server each require an available TCP port in order for you to access them. TSM defaults to port 8850, and the Tableau Server Gateway service defaults to port 80. We strongly recommend that you ensure that both port 8850 and 80 are not in use on your system before installing Tableau Server. If those ports are not available, the TSM and gateway ports may be dynamically remapped to different port numbers, and there is currently no interface for displaying which port they have been remapped to.

If you are installing Tableau Server on a computer that's also running IIS (not a recommended deployment), you should modify the Tableau's gateway port number to avoid conflict with IIS. You can specify a different gateway port number during the setup process.

See [Tableau Services Manager Ports](https://help.tableau.com/current/server/en-us/ports.htm).

**Local firewall configuration**

If you are running a firewall on the computer where you will be installing Tableau Server, then you will need to open the following default ports for Tableau Server traffic. All port numbers, except 443 can be changed.

<table class="simple-table" style="">
                    <colgroup><col style="width: 10%;">
                    <col style="width: 10%;">
                    <col style="width: 50%;">
                    <col>
                    <col>
                    </colgroup><thead>
                        <tr class="TableStyle-Basic-Border-Head-Header1">
                            <th rowspan="2" style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">Port </th>
                            <th rowspan="2" style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">TCP/UDP</th>
                            <th rowspan="2" style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">Used by&nbsp;...</th>
                            <th colspan="2" class="TableStyle-Basic-Border-HeadD-Column1-Header1">TYPE OF INSTALLATION</th>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Head-Header1">
                            <th style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">All</th>
                            <th style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadD-Column1-Header1">
                                <p>Distributed / High Availability</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">80</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gateway</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">443</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">SSL. When Tableau Server is configured for SSL, the application server redirects requests to this port. Do not change this port.</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8850</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Services Manager.</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8060</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PostgreSQL database. </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8061</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PostgreSQL backup verification port</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><strong>X</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8000-9000</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Range of ports reserved by default for dynamic mapping of Tableau processes</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><b>X</b>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">27000-27009</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">TCP</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Range of ports used by Tableau Server for License service. This range must be open on the node running the License service and accessible from other nodes. By default, the initial node runs the License service.</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><b>X</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;">&nbsp;
					</td>
                        </tr>
                    </tbody>
                </table>

See [Tableau Services Manager Ports](https://help.tableau.com/current/server/en-us/ports.htm)

For information about configuring the local Windows firewall, refer to the Microsoft product documentation.

**Local administrator**

The account that you use to run Setup must be a member of the Local Administrators group on the Windows computer where Tableau Server is installed.

By default, you must also use an account with local administrator rights to run Tableau Services Manager (TSM) Web UI and CLI tools. However, after you have installed Tableau Server, you can specify a Windows group for TSM administration. See [Configure a Custom TSM Administration Group](https://help.tableau.com/current/server/en-us/security_tsm_admin_group.htm).

Use TSM to configure the Tableau Server components that rely on OS-level access, such as processes, authentication, log files, licensing, and alerts. See [TSM Authentication](https://help.tableau.com/current/server/en-us/tsm_overview.htm#Authenti).

Tableau-specific administration, such as importing users, creating sites, web authoring, etc. is performed by Tableau Server administrators. You can configure these administrative accounts by assigning roles to users after you install. The initial Tableau Server administrator account is created as part of the installation process. See [Add an Administrator Account](https://help.tableau.com/current/server/en-us/startup.htm).

**Run As service account**

A Run As service account for the Tableau Server service to run under is useful if you’re using NT Authentication with data sources or if you’re planning on doing SQL Server impersonation. For more information, see [Run As Service Account](https://help.tableau.com/current/server/en-us/runas.htm) and [SQL Server Impersonation](https://help.tableau.com/current/server/en-us/impers.htm).

In some organizations, Group Policy or other system management solutions are used to standardize permissions and accounts on application servers. If your organization runs a such a solution, be sure to configure the system to accommodate the folder permissions required by the Run As service account. See [Verify Folder Permissions](https://help.tableau.com/current/server/en-us/runas_confirm_read_ex.htm).

**Antivirus software**

Antivirus software that scans directories used by Tableau Server can interfere with installation and ongoing use of Tableau Server. In some cases, this can result in installation failures, problems starting Tableau Server, or impacts to performance. If you plan to run antivirus software on the computer running Tableau Server, follow the recommendations in the [Knowledge Base](http://kb.tableau.com/articles/howto/improving-performance-by-using-antivirus-exclusions).

_Continue to the next step: [Install and Configure Tableau Server](https://help.tableau.com/current/server/en-us/install_config_top.htm)._