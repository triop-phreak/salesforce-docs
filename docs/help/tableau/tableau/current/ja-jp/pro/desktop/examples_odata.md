---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9173939bf02a9755ee5f3f1da00bef5646f4f8e4ea0d3436bbe137ce7906bc88
title: OData
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_odata.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_odata.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 201cbd4a54d50b17041c4f73ca81054879f4843e07695c004a3e92d7307e078f
description: Connect Tableau to an OData data source (V1, V2, and V4).
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# OData

この記事では、Tableau を OData データ ソースに接続する方法について説明します。Tableau は OData V1、V2、V4 に接続します。

## はじめる前に

開始する前に、次の接続情報を収集します。

- 接続するデータのサーバー URL
- サインイン認証資格情報 (ユーザー名およびパスワード) 必要な場合のみ

## 接続してデータ ソースを設定する

1. Tableau を起動し、\[接続\] の下で \[OData\] を選択します。データ接続の完全なリストについては、\[サーバーへ\] で \[詳細\] を選択します。その後、次を実行します。
    1. **\[サーバー\]** に次のいずれかを入力します。
        - サービス内のすべてのフィードにアクセスするためのサービス URL。
        - 特定のデータ フィードにアクセスするためのフィード URL。
    2. **\[認証\]** ドロップダウンから、この接続の認証モードを選択します。
        
        - \[ユーザー名とパスワード\] を選択した場合は、ユーザー名とパスワードも入力します。
        
        - それ以外の場合は、**\[認証なし\]** を選択します。
    3. \[サインイン\] を選択します。
        
        Tableau が接続できない場合は、認証資格情報が正しいことを確認します。引き続き接続に失敗する場合は、コンピューターにおけるサーバーの検出に問題があります。サポートが必要な場合は、ネットワーク管理者またはデータベース管理者にお問い合わせください。
2. データ ソース ページで次の手順を行います。
    
    1. (任意) ページ上部にある既定のデータ ソース名を選択し、Tableau で使用する一意のデータ ソース名を入力します。たとえば、データの他のユーザーが、どのデータ ソースに接続するか推測するのに役立つ命名規則を使用します。
        
        注: Tableau Server または Tableau Cloud にデータ ソースをパブリッシュする場合、データ ソースの名前は 255 文字に制限されます。長い名前を使用すると `RepositoryException` エラーが発生します。
    2. シート タブを選択して分析を開始します。
        
        シート タブを選択すると、Tableau は抽出を作成してデータをインポートします。抽出の詳細については、[データの抽出](https://help.tableau.com/current/pro/desktop/ja-jp/extracting_data.htm)を参照してください。
        
        **注:** Tableau Desktop では OData の抽出のみがサポートされています。

## OData コネクタのサポート

- OData コネクタは抽出のみをサポートしており、一部の OData V4 機能はサポートされていません。例えば、`$expand` or `$select`.のようなインタラクティブなクエリ引数です。
- Tableau では次の OData バージョンと形式に対応しています。
    - OData V1 および V2 – フィード応答用に OData XML/Atom 形式に対応しています。
    - OData V4 および V4.01 – フィード応答用に OData-JSON 形式に対応しています。
- Tableau では、対応するすべての OData サービスのメタデータ ドキュメントが XML 形式であると想定されます。
- コレクション値のプロパティはサポートされていないため、Tableau はそれらを NULL として解釈します。

**注:** Tableau でサードパーティーの OData サービス (Intelex) またはフィードを使用する場合、データの接続と抽出が正常に行われるという保証はありません。Tableau カスタマー サポートは、サードパーティーの OData 接続に関する基本的なトラブルシューティングを提供します。Tableau カスタマーサポートは、Apache Olingo ライブラリにアクセスできません。OData の詳細なトラブルシューティングについては、システム管理者にお問い合わせください。

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。