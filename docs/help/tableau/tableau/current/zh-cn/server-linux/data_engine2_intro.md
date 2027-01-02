---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e613ca67819c9d0d0a0599c9a89e99fef192b1dae9be307eedd4325de672f1bb
title: Tableau Server 数据引擎
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/data_engine2_intro.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/data_engine2_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6e4e52f71a85dcd4297209bbcba6b0a407a0fa865ef4b1b1ae35f6c3bf624bbf
description: Understand the Hyper-powered Data Engine that drives fast extract creation and queries.
---
[跳转到主要内容](#main-content)

# Tableau Server 数据引擎

Hyper 是 Tableau 的内存中数据引擎技术，已针对大数据集或复杂数据集的快速数据摄取和分析查询处理进行优化。Hyper 为 Tableau Server、Tableau Desktop、Tableau Cloud 和 Tableau Public 中的新数据引擎提供支持。创建、刷新或查询数据提取时使用数据引擎。它也用于跨数据库联接以支持具有多个连接的联合数据源。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>进程</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Data Engine</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>状态</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">可在“状态”页面上查看 Data Engine 进程的状态。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/service_viewstatus.htm" class="xref">查看服务器进程状态</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>日志记录</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Data Engine 进程生成的日志位于 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>hyper</code> 中。有关详细信息，请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/logs_loc.htm" class="xref">Tableau Server 日志和日志文件位置</a>。</td></tr></tbody></table>

## 内存和 CPU 使用率

数据引擎旨在利用计算机上所有可用的 CPU 和内存资源来提供最短的响应时间。

#### CPU 使用率

Hyper 技术利用 CPU 中的新指令集，并能够实现并行化和扩展到所有可用内核。Hyper 技术旨在有效地扩展到多个内核，并尽可能最大限度地利用每个单核。这意味着您可以预期在查询处理期间平均每小时 CPU 总使用率高达 75%。增加更多的 CPU 应该可以提高性能。

**注意：**75% 的每小时平均使用率是默认值，除非您在专用服务器节点上运行数据引擎，否则应保持不变。有关在专用节点上运行数据引擎的详细信息，请参见[针对数据提取查询密集型环境进行优化](https://help.tableau.com/current/server-linux/zh-cn/perf_tuning_long_queries_for_extracts.htm)。

现代操作系统（如 Microsoft Windows、Apple macOS 和 Linux）采用多种机制来确保即使 CPU 已完全使用，传入和其他活动进程也可以同时运行。此外，为了管理总体资源消耗，并为了防止过载和完全耗尽计算机上运行的其他进程的资源，数据引擎将会监视自身，以便不超过 Tableau Server 资源管理器 (SRM) 中所设置的限制。Tableau Server 资源管理器将监视资源消耗，并在数据引擎超出预定义 的限制时通知其减少使用量。

由于数据引擎旨在利用可用的 CPU，因此有时发现 CPU 使用率峰值也是正常的。但是，如果 CPU 使用率长时间（一小时或更长时间）较高（例如：95％），则可能意味着存在以下一些情况：

- 查询负载高。如果服务器由于多个客户端请求超载而面临压力，并且查询正在排队，则可能会出现这种情况。如果经常出现这种情况，则表示需要使用更多的硬件来为客户端提供服务。在这种情况下，添加更多 CPU 应该有助于提高性能。
- 有一个长时间运行的查询。在这种情况下，Tableau Server 资源管理器将根据超时设置停止长时间运行的查询。对于版本 10.5 之前的 Tableau Server 版本，情况也是如此。

有关 Tableau Server 资源管理器的详细信息，请参见[一般性能准则](https://help.tableau.com/current/server-linux/zh-cn/perf_guidelines.htm##SRM)。

#### 内存使用情况

数据引擎的内存使用情况取决于回答查询所需的数据量。数据引擎将先尝试在内存中运行查询。系统会分配工作集内存以在查询处理期间存储中间数据结构。在大多数情况下，系统具有足够的内存来执行这些类型的处理，但是如果没有足够的可用内存，或者 RAM 使用率超过 80%，则数据引擎将通过暂时写入磁盘转变为假脱机状态。查询得到回答后，临时文件将被删除。因此，假脱机表明可能需要更多内存。应该适当监视和升级内存使用量，以避免因假脱机造成的性能问题。

为了管理计算机上的内存资源，Tableau Server 资源管理器 (SRM) 会设置数据引擎的最大内存限制。

## 服务器配置、可扩展性和性能

- 每个在 Tableau Server 上安装了文件存储、应用程序服务器 (VizPortal)、VizQLServer、数据服务器或后台程序实例的节点将自动安装单个数据引擎实例。数据引擎可以自行扩展，并根据需要使用尽可能多的 CPU 和内存，因此不需要多个数据引擎实例。有关服务器进程的详细信息，请参见[Tableau Server 进程](https://help.tableau.com/current/server-linux/zh-cn/processes.htm)。
- 在安装文件存储的节点上安装的数据引擎实例用于查询视图请求的数据。在安装后台程序的节点上安装的数据引擎实例用于创建和刷新数据提取。在进行性能调整时，这是一个重要的考虑因素。有关详细信息。请参见[性能调整](https://help.tableau.com/current/server-linux/zh-cn/perf_tuning.htm)。
- 数据服务器、VizQL Server 和应用程序服务器 (VizPortal) 都使用数据引擎的本地实例，来执行跨数据库联接并创建阴影数据提取。仅当您使用基于非传统 Excel 文件、文本文件或统计文件的工作簿时，才会创建阴影数据提取文件。Tableau 会创建阴影数据提取文件以便更快地加载数据。
- 在 Tableau Server 10.5 中，安装后台程序时会自动安装数据引擎的一个实例。后台程序进程使用安装在同一节点上的数据引擎 (hyperd.exe) 的单个实例。

> [!IMPORTANT]
> 
> **非常重要！**当数据引擎安装在与文件存储相同的节点上时，有一些例外情况。如果文件存储是在 Tableau Server 外部配置的，数据引擎不再随文件存储一起安装。在此配置中（Tableau Server 配置为包含外部文件存储），数据引擎将继续与其他进程一起安装，如上所述。此外，您还可以在没有其他进程的节点上配置数据引擎 - 但仅当文件存储是在外部配置的情况才能这样做。有关外部文件存储的详细信息，请参见[Tableau Server 外部文件存储](https://help.tableau.com/current/server-linux/zh-cn/server_external_filestore_storage.htm)。

### 可扩展性：

您可以使用新数据引擎进行扩展：由于内核得到充分利用，因此添加更多内核可以使单个查询执行得更快，而这可以在更短时间内执行更多查询。

应该适当监视和升级内存使用量，以避免因假脱机造成的性能问题。

有关可扩展性的详细信息，请参见 [Tableau Server 可扩展性](https://www.tableau.com/zh-cn/learn/whitepapers/tableau-server-scalability-10-5)。

### 性能：

#### 性能优点

从 10.5 开始，Hyper 技术已与 Tableau 数据引擎集成，为您带来了以下主要优点：

- **更快的数据提取创建速度：**借助 Hyper 技术，生成数据提取的速度几乎与源系统提供数据的速度不相上下，无需进行排序。
- **支持更大的数据提取：**在此版本之前，您可能无法将所有数据放入一个数据提取中。利用 Hyper 技术，将能在单一数据提取中包括更大量的数据。
- **数据提取分析速度更快：**在许多情况下，您会发现针对更大数据提取或包含复杂计算的工作簿的数据查询变得更快。

以下是为什么由 Hyper 提供支持的数据引擎在更大或更复杂的数据提取上性能更出色并进行优化以便更快查询的一些原因：

- **Hyper 技术旨在更快地使用数据。**与以前的版本不同，数据引擎不执行任何后处理，如排序。使用 Hyper，不需要像排序这样的后处理步骤，从而使数据引擎能够更好地执行更大的数据提取。
- **Hyper 技术优化了内存。**这意味着在需要的时候，所有数据都会在内存中。这导致数据访问时间更短。
- **Hyper 技术优化了 CPU。**这意味着数据引擎现在可以完全并行执行查询并利用可用的 CPU，从而使查询执行时间几乎与计算机内核数量成线性比例关系。
- **Hyper** 是一个编译查询引擎。查询被解释或编译为机器代码以获得最佳性能，并允许数据引擎从现代硬件（CPU、大型主存储器容量）中获得最高性能。
- **Hyper 技术使用高级查询优化来加快查询速度。**与以前的 Tableau 数据引擎相比，新数据引擎除了采用许多其他高级技术之外，例如实现每列的最小值和最大值、用于优化搜索范围的迷你索引、更精细的数据块级字典、用于联接和子查询性能优化的高级逻辑，还大大改进了性能和可伸缩性。

有关性能的详细信息，请先参见[一般性能准则](https://help.tableau.com/current/server-linux/zh-cn/perf_guidelines.htm)，并参见[性能调整](https://help.tableau.com/current/server-linux/zh-cn/perf_tuning.htm)。