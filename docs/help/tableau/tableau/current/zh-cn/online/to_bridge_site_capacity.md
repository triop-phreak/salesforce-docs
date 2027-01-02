---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a06779d502312c8efa8380739cbb444b5379c68675bd668221be0386c8143132
title: Bridge 站点容量
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/to_bridge_site_capacity.md
canonical_url: https://help.tableau.com/current/online/zh-cn/to_bridge_site_capacity.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e1c350e56866fe264088c8cdf5580cd54f14342068c9a8b97f11018c97c7661
description: Understand how Tableau Bridge affects site storage capacity.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# Bridge 站点容量

站点对于工作簿和数据提取有 1 TB 的存储限制。非标准版本或附加组件可提供额外容量。发布到站点的单个工作簿或数据源（实时或数据提取）的最佳最大大小为 25 GB。

Tableau Bridge 可能会对站点容量产生影响。

- Tableau Bridge 生成的数据提取确实会对站点存储容量产生影响。
- 通过 Bridge 提取的虚拟连接和嵌入式数据源也会影响站点容量。这是因为数据是通过 Tableau Cloud 后台程序处理的。

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">容量类型</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Bridge 对站点容量的影响？</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td rowspan="2" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>存储</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">站点</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>是（数据提取），请参见<a href="https://help.tableau.com/current/online/zh-cn/cloud_manager_capacity_site.htm#storage" class="xref">存储</a>。</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">单个工作簿、已发布数据源或流程大小</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>是，请参见<a href="https://help.tableau.com/current/online/zh-cn/cloud_manager_capacity_site.htm#storage" class="xref">存储</a>。</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3"><b>使用 Bridge 提取已发布数据源</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">每日刷新</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">否</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">并发刷新</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>否</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">单个刷新运行时间</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">否</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3"><b>使用 Bridge 的虚拟连接和嵌入式数据源</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">每日刷新</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">是，请参见<a href="https://help.tableau.com/current/online/zh-cn/cloud_manager_capacity_site.htm#extracts" class="xref">数据提取 - 每日、运行时和内存使用量</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">并发刷新</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">是，请参见<a href="https://help.tableau.com/current/online/zh-cn/cloud_manager_capacity.htm#extracts" class="xref">数据提取并发</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">单个刷新运行时间</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">是，请参见<a href="https://help.tableau.com/current/online/zh-cn/cloud_manager_capacity_site.htm#extracts" class="xref">数据提取 - 每日、运行时和内存使用量</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"></tr><tr class="TableStyle-Basic-Border-Body-Body1"></tr></tbody></table>