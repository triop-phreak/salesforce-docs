---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f828a7855505c6b548ca948d45dc0df29aad05ce96a9b6d800b8e865a2ec84e8
title: 開発者向けリソース
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/dev_resources.md
canonical_url: https://help.tableau.com/current/online/ja-jp/dev_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 16122ef59e003ee13da93c93bcd379c8787a405c76ec5677c13bbbaf7ac50fbd
description: Overview of developer resources like the JavaScript API, REST API, and Developer Portal.
---
[メイン コンテンツに進む](#main-content)

# 開発者向けリソース

[Tableau 開発者ポータル](https://www.tableau.com/ja-jp/developer)では、Tableau の拡張と自動化に関連するすべてのことを行うことができます。そこでは、下記へアクセスすることができます :

- **JavaScript API** — Tableau の視覚化をユーザー自身の Web アプリケーションに統合します。
- **Tableau Cloud Manager REST API** — テナント内の複数の Tableau Cloud サイトとそのユーザーを一元的に管理および構成します。
- **Tableau REST API** — HTTP を経由して、Tableau Server または Tableau Cloud でプロビジョニング、パーミッション、パブリッシュを管理します。\[REST API\] を使用すると、データ ソース、プロジェクト、ワークブック、サイト ユーザー、およびサイトの機能にアクセスできます。このアクセスを使ってカスタム アプリケーションを作成したり、サーバー リソースとの相互作用をスクリプトしたりできます。
- **Tableau SDK** — C、C++、Java または Python を使って任意のデータから抽出を作成し、抽出したものをパブリッシュします。
- **Tableau メタデータ API** — GraphQL を使用して、Tableau コンテンツおよび関連する外部アセットとメタデータを検出してクエリを実行できます。
- **Web データ コネクター** — JavaScript で Tableau 接続を作成し、HTTP 経由でアクセス可能なほぼすべてのデータへ接続できます。これには、内部 Web サービス、JSON データ、XML データ、REST API およびその他多くのリソースが含まれる場合があります。
- ODBC コネクター — ODBC (Open Database Connectivity) を使って接続を作成します。ODBC は、データ ソースの幅広い配列でサポートされているデータ アクセス プロトコルです。Tableau Desktop では、ODBC 内蔵のコネクタを使用して、任意の ODBC 準拠のソースに接続することができます。

これらのリソースに加え、完全なドキュメントやサンプルの入手や、Tableau 開発者コミュニティとのコラボレーションが可能になります。

### **Tableau Cloud ユーザーに対する注意事項**

- Tableau Cloud に対する REST API 呼び出しを開始するときは、サイトが存在するインスタンス上で URL を使用する必要があります。たとえば、https://10ay.online.tableau.com/
    
    詳細については、[「URI を使用してリソースを指定する」](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_fundamentals.htm#using_uris_for_resources)の**「Tableau Cloud のリソースを指定する」**を参照してください。
- Tableau REST API で提供されているすべての方法が Tableau Cloud に適用される訳ではありません。詳細については、[「API リファレンス」](https://help.tableau.com/current/api/rest_api/en-us/help.htm#REST/rest_api_ref.htm)のカテゴリ別 API リストを参照してください。

[開発者コミュニティにアクセスする](https://community.tableau.com/s/topic/0TO4T000000QF8eWAG/developers)