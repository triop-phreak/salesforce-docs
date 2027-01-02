---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6767f68bf302756bb0a7551505791ed1cca314d1aa19698c587c456efca48417
title: 表範囲の詳細レベル表現
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/public/desktop/calculations_calculatedfields_lod_tablescoped.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/ja-jp/calculations_calculatedfields_lod_tablescoped.htm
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