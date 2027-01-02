---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 57397ed4d9f774c40b86d58c85b2190024da64d83516cbdbfb080573cad47def
title: Bridge 站台容量
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/online/to_bridge_site_capacity.md
canonical_url: https://help.tableau.com/v0.0/online/zh-tw/to_bridge_site_capacity.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df9f75d51183d7d76b3b052b889f431fc560c8390f00eec3c98ff10e3e41ee86
description: Understand how Tableau Bridge affects site storage capacity.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# Bridge 站台容量

工作簿與擷取上限為 1 TB 存儲空間的站台。非標準版本或附加元件可提供額外容量。發佈到站台的單個工作簿或資料來源（即時或擷取）的最大大小可以為 25 GB。

Tableau Bridge 會對站台容量產生影響。

- Tableau Bridge 產生的擷取確實會對站台儲存容量產生影響。
- 透過 Bridge 擷取的虛擬連線和內嵌資料來源也會影響站台容量。這是因為資料是透過 Tableau Cloud 背景程式處理的。

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">容量類型</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Bridge 是否會對站台容量產生影響？</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td rowspan="2" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>儲存</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">站台</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>會（擷取），請參閱<a href="https://help.tableau.com/v0.0/online/zh-tw/cloud_manager_capacity_site.htm#storage" class="xref">儲存</a>。</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">單個工作簿、已發佈資料來源或流程大小</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>會，請參閱<a href="https://help.tableau.com/v0.0/online/zh-tw/cloud_manager_capacity_site.htm#storage" class="xref">儲存</a>。</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3"><b>使用 Bridge 擷取已發佈資料來源</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">每日重新整理</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">否</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">同時重新整理</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>否</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">單個重新整理執行階段</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">否</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3"><b>使用 Bridge 的虛擬連線和內嵌資料來源</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">每日重新整理</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">會，請參閱<a href="https://help.tableau.com/v0.0/online/zh-tw/cloud_manager_capacity_site.htm#extracts" class="xref">擷取 - 每日、執行階段和記憶體使用量</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">同時重新整理</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">會，請參閱 <a href="https://help.tableau.com/v0.0/online/zh-tw/cloud_manager_capacity.htm#extracts" class="xref">擷取並行</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">單個重新整理執行階段</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">會，請參閱<a href="https://help.tableau.com/v0.0/online/zh-tw/cloud_manager_capacity_site.htm#extracts" class="xref">擷取 - 每日、執行階段和記憶體使用量</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"></tr><tr class="TableStyle-Basic-Border-Body-Body1"></tr></tbody></table>