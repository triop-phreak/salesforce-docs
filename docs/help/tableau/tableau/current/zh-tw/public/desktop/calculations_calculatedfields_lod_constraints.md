---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d7d3e3fc2f25cd1457e5160babba35d287ba5100e22d3d79d7f55bd52f95a916
title: 詳細層級運算式的資料來源約束
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/calculations_calculatedfields_lod_constraints.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/calculations_calculatedfields_lod_constraints.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab1b9317eb17fd5d65e21ef0fddf8c2f42754c5a35d6508b325ebafc17216427
description: Understand data source constraints and version limits for Level of Detail expressions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[跳至主要內容](#main-content)

# 詳細層級運算式的資料來源約束

對於某些資料來源，只有最新版本才支援詳細層級運算式。某些資料來源完全不支援詳細層級運算式。

此外，某些資料來源有複雜性限制。Tableau 將不會為這些資料庫停用計算，但在計算變得過於複雜的情況下，將可能會出現查詢錯誤。

<table class="table--stripes"><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>資料來源</b></td><td class="BodyD-Column1-Body1"><b>支援</b></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Amazon EMR Hadoop Hive</td><td class="BodyD-Column1-Body1">Hive 0.13 及更高版本支援。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Aster Database</td><td class="BodyD-Column1-Body1">版本 4.5 及更高版本支援。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Cloudera Hadoop</td><td class="BodyD-Column1-Body2">Hive 0.13 及更高版本支援。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Cloudera Impala</td><td class="BodyD-Column1-Body1">Impala 1.2.2 及更高版本支援。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">多維資料集（多維資料來源）</td><td class="BodyD-Column1-Body2">不支援。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">DataStax Enterprise</td><td class="BodyD-Column1-Body1">不支援。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Firebird</td><td class="BodyD-Column1-Body1">版本 2.0 及更高版本支援。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Generic ODBC</td><td class="BodyD-Column1-Body2">受限。取決於特定資料來源。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Google Big Query</td><td class="BodyD-Column1-Body1">標準 SQL 支援，舊版 SQL 不支援。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Hortonworks Hadoop Hive</td><td class="BodyD-Column1-Body2"><p>Hive 0.13 及更高版本支援。</p><p>在 HIVE 版本 1.1 上，組建交叉聯結的詳細層級運算式不可靠。</p><p>如果沒有要在其上進行聯結的顯式欄位，則會出現交叉聯結。例如，對於詳細層級運算式 <code>{fixed [Product Type] : sum(sales)}</code>，如果檢視僅包含一個維度 [<span class="uicontrol">出貨模式</span>]，則 Tableau 將建立交叉聯結。交叉聯結組建一些列，這些列將第一個表中的每個列與第二個表中的每個列合併。</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">IBM DB2</td><td class="BodyD-Column1-Body2">版本 8.1 及更高版本支援。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">MarkLogic</td><td class="BodyD-Column1-Body1">版本 7.0 及更高版本支援。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Microsoft Access</td><td class="BodyD-Column1-Body2">不支援。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">以 Microsoft Jet 為基礎的連線（Microsoft Excel、Microsoft Access 和文字的舊版連接器）</td><td class="BodyD-Column1-Body1">不支援。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Microsoft SQL Server</td><td class="BodyD-Column1-Body2">SQL Server 2005 及更高版本。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Mongo DB</td><td class="BodyD-Column1-Body2">不支援。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">IBM PDA (Netezza)</td><td class="BodyD-Column1-Body2">版本 7.0 及更高版本支援。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Oracle</td><td class="BodyD-Column1-Body1">版本 9i 及更高版本支援。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Actian Matrix (ParAccel)</td><td class="BodyD-Column1-Body2">版本 3.1 及更高版本支援。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Pivotal Greenplum</td><td class="BodyD-Column1-Body1">版本 3.1 及更高版本支援。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">PostgreSQL</td><td class="BodyD-Column1-Body2">版本 7 及更高版本支援。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">SAP Sybase IQ</td><td class="BodyD-Column1-Body2">版本 15.1 及更高版本支援。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Splunk</td><td class="BodyD-Column1-Body2">不支援。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Vertica</td><td class="BodyD-Column1-Body1">版本 6.1 及更高版本支援。</td></tr></tbody></table>