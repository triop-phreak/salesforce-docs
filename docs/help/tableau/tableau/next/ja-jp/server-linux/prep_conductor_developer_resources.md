---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dbff4bd612ef429d472ca0cde0d1fcf932dfdc4ba88982052eb114d51e7c2baa
title: 開発者向けリソース - REST API
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/prep_conductor_developer_resources.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/prep_conductor_developer_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e20c4fc6213bfed6be8ffe3910b40b1edc98db833d92d868d08b5bfa7898f24d
description: Use Tableau Server REST APIs to automate flow management and integration.
products:
  - Tableau Prep
  - Tableau Data Management
---
[メイン コンテンツに進む](#main-content)

# 開発者向けリソース - REST API

Tableau Server REST API を使用すると、Tableau を既存のワークフローに自動的およびシームレスに統合できます。Tableau Server REST API を使用すると、コンテンツ、ユーザー、サイト、さらに今ではフローにも、プログラムでアクセスして利用できます。HTTP を経由すると、Tableau Server または Tableau Cloud でプロビジョニング、パーミッション、パブリッシュを管理できます。REST API を使用すると、データ ソース、プロジェクト、ワークブック、サイト ユーザー、サイト、およびフローの各機能にアクセスできます。このアクセスを使ってカスタム アプリケーションを作成したり、サーバー リソースとの相互作用をスクリプトしたりできます。

Tableau REST API は、次のフローの機能をサポートしています。

新しいフローのエンドポイントが追加されたことで、フローのパブリッシュ、フローのスケジュール設定、オンデマンドによるフローの実行、パーミッションの管理、フローのダウンロードなどがサポートされるようになりました。フローの新しい REST API エンドポイントの全リストについては、[「フローのメソッド」](https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref_flow.htm)を参照してください。

また、[既存のエンドポイント](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm)が更新され、フローの新しいスケジュールの作成、新しいサイトの作成、既存のサイトの更新、および既定のパーミッションの管理などがサポートされるようになりました。

**注意**: REST API を使用してフローを実行する場合は、データ管理 ライセンスが必要です。