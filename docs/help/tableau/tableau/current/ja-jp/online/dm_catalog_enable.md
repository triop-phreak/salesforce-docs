---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7fc4bcf1329d4d159603fa602f0b03ddf3a329b7452d9b354107f256f83e2539
title: Tableau Catalog の有効化
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/dm_catalog_enable.md
canonical_url: https://help.tableau.com/current/online/ja-jp/dm_catalog_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a269377141ae35089230f6bdae20a0325e87139b66a9e9237e96658979fbc934
description: Enable Tableau Catalog to discover and index content and metadata on your site.
products:
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Tableau Catalog の有効化

[Tableau Catalog](https://help.tableau.com/current/online/ja-jp/dm_catalog_overview.htm) は、ワークブック、データ ソース、シート、メトリクス、フローなど、Tableau Cloud サイトや Tableau Server のすべてのコンテンツを検出してインデックス化します。(従来のメトリクス機能は、2024 年 2 月の Tableau Cloud、Tableau Server バージョン 2024.2 で廃止されました。詳細については、[「メトリクスの作成とトラブルシューティング (廃止)」](https://help.tableau.com/current/online/ja-jp/metrics_create.htm)を参照してください。) コンテンツ (またはメタデータ)、およびコンテンツのスキーマと系列についての情報を収集するために、インデックス作成が使用されます。その後メタデータより、Catalog は Tableau Cloud サイトまたは Tableau Server 上のコンテンツが使用するすべてのデータベース、ファイル、表を特定します。

Catalog は データ管理 ライセンスで入手可能です。詳細については、[データ管理 について](https://help.tableau.com/current/online/ja-jp/dm_overview.htm)を参照してください。

Catalog に加え、[メタデータ メソッド](https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref_metadata.htm)を使用して [Tableau メタデータ API](https://help.tableau.com/current/api/metadata_api/ja-jp/index.html) や Tableau REST API からコンテンツについてのメタデータにアクセスすることもできます。

## Tableau Cloud 上の Catalog

Tableau Cloud サイトに データ管理 がある場合、Catalog は自動的に有効になります。

Tableau Cloud Standard をお持ちで、データ管理 を含むエディションにアップグレードする場合、サイト管理者が Catalog を一度有効にする必要があります。

1. 管理者の認証資格情報を使用して Tableau Cloud にサインインします。
2. 左側のナビゲーション ペインで、\[設定\] をクリックします。
3. \[Tableau Catalog\] の \[全般\] タブで \[Tableau Catalog をオンにする\] チェック ボックスを選択します。

Tableau Cloud サイトに データ管理 がある場合、Tableau Cloud サイトに存在するコンテンツのインデックスが作成されます。コンテンツのインデックス作成にかかる時間は、持っているコンテンツの量によって異なります。コンテンツが最初にインデックス化された後、Catalog は新しくパブリッシュされたコンテンツや資産に対する他の変更を監視し、バックグラウンドで引き続きインデックス化します。

サイトが Standard にダウングレードされると、Catalog はオフになります。

## Catalog のトラブルシューティング

Catalog の使用時に、ユーザーは次のいずれかの問題に直面する可能性があります。

#### 「Timeout limit and node limit exceeded (タイムアウト制限およびノード制限を超過しました)」メッセージ

大量の結果を返す必要がある Catalog のタスクが のすべてのシステム リソースを消費してしまわないようにするため、Catalog ではタイムアウト制限とノード制限の両方を設けています。

- **タイムアウト制限**
    
    Catalog 内のタスクがタイムアウト制限に達すると、管理者およびユーザーに次のメッセージが表示されます。
    
    _「Showing partial results, Request time limit exceeded.Try again later. (結果の一部を表示しています。要求時間の制限を超過しました。後でもう一度やり直してください。)」_または TIME\_LIMIT\_EXCEEDED
- **ノード制限**
    
    Catalog 内のタスクがノード制限に達すると、管理者およびユーザーに次のメッセージが表示されます。
    
    NODE\_LIMIT\_EXCEEDED