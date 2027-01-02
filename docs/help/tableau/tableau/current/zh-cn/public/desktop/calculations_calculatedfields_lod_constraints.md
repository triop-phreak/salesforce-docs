---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 54c2a911577e3dda5d1af072b939e0ea1a8be3f1dbef0269f16ec94ea30b6a97
title: 详细级别表达式的数据源约束
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/calculations_calculatedfields_lod_constraints.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/calculations_calculatedfields_lod_constraints.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b4341d8e6226227dad2dc3b8364452c0326b7ebba6daf581f9641abb44698863
description: Understand data source constraints and version limits for Level of Detail expressions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[跳转到主要内容](#main-content)

# 详细级别表达式的数据源约束

对于某些数据源，只有最新版本才支持详细级别表达式。某些数据源完全不支持详细级别表达式。

此外，某些数据源有复杂性限制。Tableau 将不会为这些数据库禁用计算，但在计算变得过于复杂的情况下，将可能会出现查询错误。

<table class="table--stripes"><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>数据源</b></td><td class="BodyD-Column1-Body1"><b>支持</b></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Amazon EMR Hadoop Hive</td><td class="BodyD-Column1-Body1">Hive 0.13 及更高版本支持。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Aster Database</td><td class="BodyD-Column1-Body1">版本 4.5 及更高版本支持。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Cloudera Hadoop</td><td class="BodyD-Column1-Body2">Hive 0.13 及更高版本支持。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Cloudera Impala</td><td class="BodyD-Column1-Body1">Impala 1.2.2 及更高版本支持。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">多维数据集（多维数据源）</td><td class="BodyD-Column1-Body2">不支持。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">DataStax Enterprise</td><td class="BodyD-Column1-Body1">不支持。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Firebird</td><td class="BodyD-Column1-Body1">版本 2.0 及更高版本支持。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Generic ODBC</td><td class="BodyD-Column1-Body2">受限。取决于特定数据源。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Google Big Query</td><td class="BodyD-Column1-Body1">标准 SQL 支持，旧版 SQL 不支持。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Hortonworks Hadoop Hive</td><td class="BodyD-Column1-Body2"><p>Hive 0.13 及更高版本支持。</p><p>在 HIVE 版本 1.1 上，生成交叉联接的详细级别表达式不可靠。</p><p>如果没有要在其上进行联接的显式字段，则会出现交叉联接。例如，对于详细级别表达式 <code>{fixed [Product Type] : sum(sales)}</code>，如果视图仅包含一个维度 [<span class="uicontrol">Ship Mode</span>]，则 Tableau 将创建交叉联接。交叉联接生成一些行，这些行将第一个表中的每个行与第二个表中的每个行合并。</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">IBM DB2</td><td class="BodyD-Column1-Body2">版本 8.1 及更高版本支持。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">MarkLogic</td><td class="BodyD-Column1-Body1">版本 7.0 及更高版本支持。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Microsoft Access</td><td class="BodyD-Column1-Body2">不支持。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">基于 Microsoft Jet 的连接（Microsoft Excel、Microsoft Access 和文本的旧版连接器）</td><td class="BodyD-Column1-Body1">不支持。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Microsoft SQL Server</td><td class="BodyD-Column1-Body2">SQL Server 2005 及更高版本。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Mongo DB</td><td class="BodyD-Column1-Body2">不支持。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">IBM PDA (Netezza)</td><td class="BodyD-Column1-Body2">版本 7.0 及更高版本支持。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Oracle</td><td class="BodyD-Column1-Body1">版本 9i 及更高版本支持。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Actian Matrix (ParAccel)</td><td class="BodyD-Column1-Body2">版本 3.1 及更高版本支持。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Pivotal Greenplum</td><td class="BodyD-Column1-Body1">版本 3.1 及更高版本支持。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">PostgreSQL</td><td class="BodyD-Column1-Body2">版本 7 及更高版本支持。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">SAP Sybase IQ</td><td class="BodyD-Column1-Body2">版本 15.1 及更高版本支持。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Splunk</td><td class="BodyD-Column1-Body2">不支持。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Vertica</td><td class="BodyD-Column1-Body1">版本 6.1 及更高版本支持。</td></tr></tbody></table>