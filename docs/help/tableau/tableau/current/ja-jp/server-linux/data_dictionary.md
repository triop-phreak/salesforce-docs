---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e54172da760acf9bf8721c4d2eb1d56403a61c2ee1f962a54f994b74d0bc1700
title: Tableau Server データ ディクショナリ (ワークグループ データベース) について
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/data_dictionary.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/data_dictionary.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 270b7f85935d80880947c73c3cd0b4100fbb2dfbfeefc508dfd2626243cbd0c4
description: Understand the Tableau Server Data Dictionary describing the workgroup PostgreSQL repository database.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server データ ディクショナリについて

Tableau Server データ ディクショナリには、Tableau Server リポジトリの "workgroup" PostgreSQL データベースに含まれる表およびビューに関する情報が含まれています。このデータベースは、Tableau Server に永続的なストレージを提供し、Tableau Server アプリケーションのサポートを主な目的としています。このデータ ディクショナリは、Tableau Server での使用方法に関する情報のクエリをこのデータベースに対して実行するユーザーを対象としたもので、データベースに含まれる表とフィールドをすべて網羅したものではありません。このデータベースとその内容は Tableau Server をサポートすることを目的としているため、構造や内容が警告なしに変更される場合もあります。つまり、データベースにクエリを直接実行して作成したカスタム ビューは使用できなくなる可能性があります。

> [!IMPORTANT]
> 
> **重要**: データ ディクショナリでは、**現状**レベルのサポートが提供されます。データベースへのクエリの記述や壊れたワークブックの更新など、ディクショナリに基づくレポートの作成については、Tableau コミュニティー フォーラムに参加してください。

[データ ディクショナリを開く](https://tableau.github.io/tableau-data-dictionary/2026.3/data_dictionary.htm "データ ディクショナリ")。