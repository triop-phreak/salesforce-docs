---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c6642cd23b044f94f8d205cc75905ae90ad01f8c201afa07352ec6280846dbe3
title: 服务器升级 - 最低硬件推荐配置
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/server-upgrade-prepare-min-HW-recommendations.md
canonical_url: https://help.tableau.com/current/server/zh-cn/server-upgrade-prepare-min-HW-recommendations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 530fc25652acf78f08c26ccb61fdbcdcc76a77a377042eda8247d73a520c66a0
description: Review minimum hardware recommendations before a Tableau Server upgrade.
---
[跳转到主要内容](#main-content)

# 服务器升级 - 最低硬件推荐配置

对于生产用途，您在其上升级 Tableau Server 的计算机至少应满足或超过最低硬件推荐配置。这些推荐配置为一般性配置。Tableau Server 安装的实际系统需求可能因许多因素而异，其中包括用户数以及数据提取的数量和大小。如果安装程序确定您的计算机未满足以下建议的要求，您将收到警告，但可以继续进行安装过程。此处列出的最低推荐配置将作为一般准则。但是，适用于您的环境的建议可能会有所不同。有关详细信息，请参见[推荐的基准配置](https://help.tableau.com/current/server/zh-cn/server_baseline_config.htm)主题的[“硬件推荐配置”部分](https://help.tableau.com/current/server/zh-cn/server_baseline_config.htm#hardware-recommendations)。

<table class="table--plain"><colgroup><col><col style="width: 214px;"><col><col><col></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>安装类型</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>处理器</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>CPU</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>可用磁盘空间</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3"><p>单节点</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>64 位（x86_64 芯片组）</li><li>必须支持 SSE4.2 和 POPCNT 指令集</li><li>不支持基于 ARM 的处理器</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>8 个内核（16 个 vCPU），2.0 GHz 或更高频率</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>版本 2022.3 及更高版本：</p><ul><li>128 GB</li></ul><p>版本 2021.4.0 至版本 2022.1.x：</p><ul><li>64 GB</li></ul><p>版本 2021.3.x 及更低版本：</p><ul><li>32 GB</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>50 GB</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">如果要将 Tableau Prep Conductor 添加到 Tableau Server 安装，我们建议您添加另一个节点，并将其专用于运行 Tableau Server Prep Conductor。此节点应至少有 4 个内核（8 个 vCPU）和 16 GB RAM。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">推荐交换内存：Windows 默认页面文件设置。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>多节点和企业部署</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" colspan="4"><p colspan="4">请与 Tableau 联系以获得技术指导。</p><p>节点必须满足或超过最低硬件推荐配置，但以下情况除外：</p><ul><li><p>运行最多两个后台程序实例的专用后台程序节点，其中 4 个内核是可以接受的。</p></li><li><p>专用于 Tableau Prep Conductor 的节点：最少 4 个内核（8 个 vCPU）和 16 GB RAM。</p></li><li><p>独立网关的专用节点：至少 2 个内核（4 个 vCPU）、8 GB RAM 和 100 GB 可用磁盘空间。</p></li></ul></td></tr></tbody></table>

**重要信息：**在初始化 TSM 之前，无法检查磁盘空间要求。

- 可用磁盘空间在 Tableau Server 安装程序解压缩之后计算而得。安装程序使用约 1 GB 空间。您可能需要分配额外的磁盘空间，具体情况视各种因素（比如您是否将使用数据提取）而定。
- **外部文件存储的网络附加存储空间要求：**如果计划[将 Tableau Server 配置为包含外部文件存储](https://help.tableau.com/current/server/zh-cn/server_external_filestore_storage.htm)，则需要估计专用于网络附加存储的存储空间。
    
    估算存储空间：必须考虑发布和刷新数据提取所需的存储空间。此外，还必须考虑存储库备份的大小，除非您按照[选项 2：单独备份存储库](https://help.tableau.com/current/server/zh-cn/server_external_filestore_storage_backup_restore.htm#backup-repository-separately)主题中的描述特别选择了单独进行存储库备份的选项。
    
    - 数据提取：
        - 考虑将发布到 Tableau Server 的数据提取的数量，以及每个数据提取的大小。通过将若干数据提取发布到 Tableau Server 并随后检查使用的磁盘空间来测试您的需求。您可以使用这一磁盘空间量来帮助您算出一段时间内有多少数据提取将发布到 Tableau Server，以及每个现有数据提取的大小将如何增长。
        - 考虑数据提取刷新期间临时目录所需的空间。在刷新期间存储数据提取的临时目录需要的磁盘空间可能最多要比数据提取的最终文件大小大三倍。
    - 存储库备份：
        - 若要获取存储库数据的估计值，请检查 `<data directory>/pgsql/data/base` 目录的大小。
        - 若要获取存储库数据的确切大小，请打开备份文件并使用 `workgroup.pg_dump` 文件的大小。
- 内核数基于“物理”内核。物理内核可能表示实际服务器硬件或虚拟机 (VM) 上的内核。出于计算内核数的目的，将忽略超线程。
- 显示的 RAM 是单节点安装的最低推荐配置。举例来说，根据活动、用户数以及后台作业，RAM 越多，您的安装运行得就更好。

若要查看完整的建议列表并查看最低要求，请参见[Tableau Server 的最低硬件要求和推荐配置](https://help.tableau.com/current/server/zh-cn/server_hardware_min.htm)。有关 Tableau 在内部用于测试可扩展性的硬件规格，请参见[适用于生产安装的硬件推荐配置](https://help.tableau.com/current/server/zh-cn/server_baseline_config.htm#Hardware)。

有关云端 Tableau Server 的硬件推荐配置，请参见以下内容：

- [选择 AWS 实例类型和大小](https://help.tableau.com/current/server/zh-cn/ts_aws_virtual_machine_selection.htm)
- [选择 Google 计算引擎虚拟机类型和大小](https://help.tableau.com/current/server/zh-cn/ts_gcp_virtual_machine_selection.htm)
- [选择 Microsoft Azure 虚拟机类型和大小](https://help.tableau.com/current/server/zh-cn/ts_azure_virtual_machine_selection.htm)

## 确定计算机硬件

为了确定计算机拥有的物理内核数，Tableau Server 安装程序将查询操作系统。若要查看安装程序在您的计算机上检测到的硬件信息，请打开位于安装 Tableau Server 的计算机上以下文件夹中的 `tabadmin.log` 文件：

<install directory>\\ProgramData\\Tableau\\Tableau Server\\logs\\tabadmin.log

在 `tabadmin.log` 文件中，查找类似于以下的行。这些行提供有关安装程序检测到的物理和逻辑内核的信息，安装程序使用这些信息来确定用于许可的内核计数。

2015-04-09 14:22:29.533 -0700\_DEBUG\_10.36.2.32:<machine name>\_:\_pid=21488\_0x2cd83560\_\_user=\_\_request=\_\_ Running hardware check

2015-04-09 14:22:29.713 -0700\_DEBUG\_10.36.2.32:<machine name>\_:\_pid=21488\_0x2cd83560\_\_user=\_\_request=\_\_ Detected 12 cores and 34281857024 bytes of memory

2015-04-09 14:22:29.716 -0700\_DEBUG\_10.36.2.32:<machine name>\_:\_pid=21488\_0x2cd83560\_\_user=\_\_request=\_\_ Hardware meets recommended specifications. Default values will be used.

### 手动确定计算机上的内核数

**注意：** 此过程取代了使用 WMIC 确定内核数的旧过程，该过程已被 Microsoft 弃用。

若要手动确定服务器有多少物理内核，您可以使用 Powershell。如果不知道您的计算机是否将满足安装 Tableau Server 的最低硬件要求，这可能非常有用。

1. 打开 Powershell。
2. 输入以下命令，该命令将列出逻辑处理器以及物理内核：
    
    Get-CimInstance -ClassName Win32\_Processor | Select-Object DeviceID, NumberOfCores, NumberOfLogicalProcessors
    
    ![命令提示符窗口显示计算机 CPU 的设备 ID 和内核数。](/tableau/current/zh-cn/server/zh-cn/Img/server_hardware_cores-powershell.jpg)
    
    在上面的示例中，服务器共有 18 个物理内核，从而有 36 个逻辑内核。

继续执行[服务器升级 - 查看更改的内容](https://help.tableau.com/current/server/zh-cn/server-upgrade-prepare-whats-changed.htm)。