---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c74ab0ac8a82388d83189a9e0858694c0c261fbc8d7ee579265e4fb94cdeda59
title: Tableau での FORMAT() 関数の回避
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/format_fields.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/format_fields.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c200d1905af6d400726504cb90b1dc0d394ad28d0234065799c22d586d3fc8ef
description: Use workarounds for formatting fields since Tableau has no FORMAT() function.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Tableau での FORMAT() 関数の回避

Tableau にはフィールドを書式設定するための FORMAT() 関数はありませんが、ワークブック内のフィールドの構造と外観を変更するためのさまざまな手段が提供されています。

- 地理的フィールドについては、[地理的役割の割り当て](https://help.tableau.com/current/public/desktop/ja-jp/maps_geographicroles.htm)を参照してください。
- 日付フィールドまたは数値フィールドについては、[既定の数値形式の設定](https://help.tableau.com/current/public/desktop/ja-jp/datafields_fieldproperties.htm#DefFormat)を参照してください。
    - カスタム日付形式については、「[カスタム日付形式](https://help.tableau.com/current/public/desktop/ja-jp/dates_custom_date_formats.htm)」を参照してください。
- フィールドの書式設定を指定するために使用できる記号と表記法については、[リテラル式の構文](https://help.tableau.com/current/public/desktop/ja-jp/functions_operators.htm#literals)を参照してください。
- 数値と null 値については、[数字と NULL 値の書式設定](https://help.tableau.com/current/public/desktop/ja-jp/formatting_specific_numbers.htm)を参照してください。

Tableau は、ビュー内の文字列フィールドの外観をカスタマイズするために使用できる広範な文字列関数も提供しています。[文字列関数](https://help.tableau.com/current/public/desktop/ja-jp/functions_functions_string.htm)を参照してください。