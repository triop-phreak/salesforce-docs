---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6247b56bead22f8ac8ba436baa8855b0cf9e7d45ee148135bcd86b644bbb41de
title: 表範囲の詳細レベル表現
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/calculations_calculatedfields_lod_tablescoped.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/calculations_calculatedfields_lod_tablescoped.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a34bf5ee916482ba71d817039f56d85d262dee717829c347197dd35cec5e6d9
description: Understand table-scoped LOD expressions that compute across the whole table without scoping keywords.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[メイン コンテンツに進む](#main-content)

# 表範囲の詳細レベル表現

スコーピング キーワードを使用せずに、テーブル レベルで詳細レベルの式を定義することができます。たとえば、次の式はテーブル全体で最小の (最も早い) オーダー日を返します。

`{MIN([Order Date])}`

これは、ディメンション宣言のない FIXED 詳細レベル表現に相当します。

`{FIXED : MIN([Order Date])}`