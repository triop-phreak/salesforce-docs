---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f1e2fc8baa778a5626df569055fc68c7a3d1c6eb4223e586dc293b5f5eb07161
title: Azure Data Lake Storage Gen2
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_azure_data_lake_gen2.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_azure_data_lake_gen2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d0cf9d2fc09606503a5c606d818a1e0348aed309bd8d294306d1ee91b127d877
description: Connect Tableau to Azure Data Lake Storage Gen2 using OAuth and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Azure Data Lake Storage Gen2

この記事では、Azure Data Lake Storage Gen2 に接続し、データ ソースを設定する方法について説明します。

## はじめる前に

始める前に、次のリストの項目を確認してください。

- OAuth 経由の Azure Active Directory のアカウント認証資格情報を取得する
- Azure Storage エンドポイントの URL を取得する
- Tableau がサポートしている認証は OAuth のみです。認証を許可するには、「connectors.tableau.com」を許可リストに登録する必要があります。

**注:** このコネクタは、Azure アカウントの既定のテナントのみを使用します。Tableau で Azure Data Lake Storage Gen 2 リソースを使用するには、それらを既定のテナントに関連付ける必要があります。

## 推奨事項

### カスタム OAuth クライアントを設定して会社の IT ポリシーを適用する

カスタム OAuth クライアントを使用すると、独自の IT ポリシーに従って OAuth 設定を制御できます。独自の OAuth クライアントを使用するオプションにより、Tableau のリリース サイクルや、Tableau の OAuth クライアントのローテーション スケジュールに縛られることがなくなります。独自の OAuth クライアントを設定する方法については、[「サイトのカスタム OAuth の構成」](https://help.tableau.com/current/server/ja-jp/config_oauth_azure_ad.htm#custom)を参照してください。

## 接続してデータ ソースを設定する

1. Tableau を起動し、\[接続\] で \[Azure Data Lake Storage Gen2\] を選択します。データ接続の完全なリストについては、\[サーバーへ\] の \[詳細\] を選択します。
2. 既定のブラウザーのタブで Tableau を開き、以下を実行します。
    
    1. Azure アカウントを使用して Azure Data Lake Storage Gen2 にサインインします。リストから 1 つを選択するか、\[別のアカウントを使用する\] を選択して、メール アドレスまたは電話番号を入力します。
    2. \[同意する\] を選択して、Tableau が Azure Data Lake Storage Gen2 データにアクセスできるようにします。
    3. 通知されたらブラウザー ウィンドウを閉じます。
3. データ ソース ページで次の手順を行います。
    
    1. \[参照\] タブで、Azure アカウントの Azure ストレージ エンドポイントを入力します。
        
        **注:** ストレージ アカウントでは、"Data Lake Storage Gen2" が有効になっている必要があります。
    2. 使用するファイルに移動して、選択します。
    
    または
    
    - \[File URL (ファイルの URL)\] タブで、ファイルの URL を入力します。

### Azure ストレージ アカウントについて

Tableau で Azure Data Lake Storage Gen2 を使用する場合、次のうち少なくとも 1 つを使用するストレージ アカウントに設定する必要があります。

- アクセスするファイルに対して明示的に付与された読み取りパーミッション (フォルダーの読み取り/実行)
- アカウントに割り当てられたストレージ BLOB データ閲覧者またはストレージ BLOB データ所有者のロール

ストレージ アカウントの設定の詳細については、Microsoft サイトの「[Azure Data Lake Storage Gen2 で使用するストレージ アカウントを作成する](https://docs.microsoft.com/ja-jp/azure/storage/blobs/create-data-lake-storage-account)」を参照してください。

Azure ストレージ アカウントには、さまざまなサービスに関連付けられた複数のエンドポイントを含めることができます。Tableau から "Data Lake Storage Gen2" に有効なストレージ エンドポイントに接続します。

ストレージ アカウントが構成されている場合、Tableau からの適切なアクセスを許可するには、BLOB サービスに対して次の CORS オプションを有効にする必要があります。

許可されるオリジンは「\*」に設定します。許可されるメソッドは「GET, OPTIONS」に設定します。

許可されるヘッダーは「\*」に設定します。

Azure ストレージ アカウントには、さまざまなサービスに関連付けられた複数のエンドポイントを含めることができます。Tableau から "Data Lake Storage Gen2" に有効なストレージ エンドポイントに接続します。

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。