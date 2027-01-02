---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f1691b282ee2106219178d6e3d01e1581474f485d07d5d23a85af6feca5a5e0
title: 磁盘要求
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/requ_diskspace.md
canonical_url: https://help.tableau.com/current/server/zh-cn/requ_diskspace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b80a06d5b0e389cb2820b1839c11640a264f0ee04e3acfbd7f6837c7c9d0b42
description: Understand disk space requirements for Tableau Server.
---
[跳转到主要内容](#main-content)

# 磁盘空间要求

通常，在估算分配给 Tableau Server 日常使用的额外磁盘空间量时，您必须考虑数据提取是否将发布到 Tableau Server 的情况，并考虑预期要发布到 Tableau Server 的工作簿的数量。如果预计要使用数据提取，Tableau 建议您至少要有几百 GB 的磁盘空间。如果预计不会使用数据提取，则可能只需要大约 50 GB 便可满足您的使用需求。若要设置驱动器空间通知，请参见[配置服务器事件通知](https://help.tableau.com/current/server/zh-cn/email.htm#drive-space)。

期望使用 Linux 版 Tableau Server？请参见[磁盘空间要求](https://help.tableau.com/current/server-linux/zh-cn/requ_diskspace.htm)。

Tableau Server 具有足够的磁盘空间至关重要。如果 Tableau Server 安装中任何节点上的磁盘空间不足，则可能会遇到性能不稳定的情况，包括无法访问 Tableau Server 或 TSM Web UI。有关故障排除步骤，请参见 Tableau 知识库中的[Tableau Server 节点上的磁盘空间使用情况疑难解答](https://help.tableau.com/current/server/zh-cn/trouble_disk_space.htm)。

以下因素会影响磁盘空间要求，以及您可能选择用于安装 Tableau Server 的位置：

## 驱动器大小和分区类型

Tableau Server 驱动器上使用的分区类型可能会影响 Tableau Server 安装的可用空间量。

- 主引导记录 (MBR) 分区支持高达 2 TB (2T) 的分区和硬盘驱动器，可在引导驱动器上使用。
- GUID 分区表 (GPT) 分区支持大小高达 18 EB 的分区和硬盘驱动器，但不能在引导驱动器上使用。在附加驱动器上安装 Tableau Server 时，这些是不错的选择，因为它们提供了很多的磁盘空间，使企业能够随着时间的推移进行扩展。

## 将数据提取发布到 Tableau Server

考虑将发布到 Tableau Server 的数据提取的数量，以及每个数据提取的大小。通过将若干数据提取发布到 Tableau Server 并随后检查使用的磁盘空间来测试您的需求。您可以使用这一磁盘空间量来帮助您算出一段时间内有多少数据提取将发布到 Tableau Server，以及每个现有数据提取的大小将如何增长。

## 刷新数据提取

考虑数据提取刷新期间临时目录所需的空间。在刷新期间存储数据提取的临时目录需要的磁盘空间可能最多要比数据提取的最终文件大小大三倍。

## 创建多个工作簿

如果使用工作簿，请考虑将发布到 Tableau Server 的工作簿的数量。单个工作簿的磁盘空间量往往很少。但是，如果预计要发布数千个工作簿，则可能需要分配额外的磁盘空间来容纳这些工作簿。

## 日志记录

为了帮助进行日常管理和故障排查，Tableau Server 会在其正常操作过程中创建日志文件。根据配置的日志记录级别，日志记录可能会对 Tableau Server 计算机上必需的磁盘空间量产生显著影响。

## 备份和还原过程

创建备份所需的可用磁盘空间因 Tableau Server 存储库和文件存储服务中的数据量及其与 tabadmincontroller 服务的搭配而异。在备份过程中，用于清理旧数据提取的后台任务会暂停。这意味着，在备份持续时间内，数据提取刷新将会将额外文件保留在原处，从而增加磁盘空间使用量。如果您的备份需要很长时间，或者您的组织使用许多定期更新的数据提取，则可能会导致使用大量的临时磁盘空间。备份完成后，将移除这些临时文件。

下表列出了备份的磁盘空间要求，具体取决于节点是承载存储库、文件存储、控制器还是它们的某些组合。在多节点 Tableau Server 环境中，您需要估计每个节点上所需的磁盘空间。

<table style="max-width: 100%;" class="simple-table"><colgroup><col style="width: 110px;"><col style="width: 110px;"><col style="width: 107px;"><col></colgroup><tbody><tr><th>存储库</th><th>文件存储</th><th>控制器</th><th>所需的磁盘空间</th></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td>&nbsp;</td><td>&nbsp;</td><td><p>存储库数据的 3 倍 + 250 MB</p><p>若要获取存储库数据的估计值，请检查 <code>&lt;data directory&gt;/pgsql/data/base</code> 目录的大小。</p><p>若要获取存储库数据的确切大小，请打开备份文件并使用 workgroup.pg_dump 文件的大小。</p></td></tr><tr><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td>&nbsp;</td><td><p>文件存储数据的 1.5 倍</p><p>若要获取文件存储数据（数据提取、流程等）的估计值，请检查 <code>&lt;data directory&gt;/dataengine</code> 目录的大小。</p></td></tr><tr><td>&nbsp;</td><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td>存储库数据的 3 倍 + 250 MB + 文件存储数据的 2.5 倍</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td>&nbsp;</td><td>存储库数据的 3 倍 + 250 MB + 文件存储数据的 1.5 倍</td></tr><tr><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td>存储库数据的 3 倍 + 250 MB + 文件存储数据的 1.5 倍</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td>存储库数据的 3 倍 + 250 MB + 文件存储数据的 2.5 倍</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-cn/Img/greencheckmark.png" alt="指示成功的复选标记图标。"></td><td>存储库数据的 3 倍 + 250 MB + 文件存储数据的 1.5 倍</td></tr></tbody></table>

#### 还原磁盘空间要求

您必须具有足够的磁盘空间才能成功运行数据库还原过程。

若要还原 Tableau Server，请执行以下操作：

- 在控制器节点上，您需要至少相当于备份存档大小的可用空间。
- 在存储库节点上，您需要至少相当于备份存档中存储库数据大小三倍的可用空间，加上 250 MB，再加上 pgsql 数据目录的大小。
- 在文件存储节点上，您需要至少相当于备份存档中 dataengine 文件夹大小两倍的可用空间。

## 站点导出和导入

站点导出和导入需要足够的磁盘空间，就像备份和还原过程一样。至少，您必须有足够的空间来存储导出的文件。您可以使用“备份和还原”的要求作为进行站点导出和导入时所需磁盘空间量的准则。

导出文件会生成到 TSM `basefilepath.site_export.exports` 变量中定义的目录。有关更多详细信息，请参见[tsm sites export](https://help.tableau.com/current/server/zh-cn/cli_sites_tsm.htm#TSMExport)。

有关文件路径及其修改方式的详细信息，请参见[tsm File Paths](https://help.tableau.com/current/server/zh-cn/cli_default_filepaths_tsm.htm)。