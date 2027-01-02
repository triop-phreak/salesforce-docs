---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 87745a7573efb00b7f829486ccb873f7a5943b899cc6d8c8d3f4e7ce71a2d318
title: Microsoft Fabric
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_ms_fabric.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_ms_fabric.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3056254a412bb0d9249094914201007708ba41f54d6fa6eb9bfb740eab29eabb
description: Connect Tableau to Microsoft Fabric using the Azure SQL Database connector or Power BI.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Microsoft Fabric

この記事では、Tableau を Microsoft Fabric に接続する方法について説明します。

## MSFT Fabric のウェアハウスまたはレイクハウスの SQL エンドポイントを使用した接続 (推奨)

Tableau [Azure SQL Database](https://help.tableau.com/current/pro/desktop/ja-jp/examples_azure_sql_database.htm) コネクタを使用して、Tableau から Microsoft Fabric のウェアハウスまたはレイクハウスの SQL エンドポイントにネイティブに接続できます。この構成は、信頼性とパフォーマンス性が最も高いユーザー エクスペリエンスを提供するため、推奨されています。

**注:** Power BI セマンティック モデルへの接続については、以下の「[Power BI に接続する](#make_cx_powerBI)」を参照してください。

### はじめる前に

Microsoft Fabric に接続する前に、以下の準備が整っていることを確認してください。

- ユーザー認証を構成する権限がある有効な Entra ID アカウント。詳細については、「[OAuth と最新の認証用に Azure AD を構成する](https://help.tableau.com/current/server/ja-jp/config_oauth_azure_ad.htm)」を参照してください。
    
    - **注:** SQL 認証は、Microsoft Fabric SQL エンドポイントでは[サポートされていません](https://learn.microsoft.com/ja-jp/fabric/data-warehouse/connectivity#considerations-and-limitations)。
- Fabric ワークスペースにアクセスし、関連するデータセットを共有するために[必要なアクセス権限](https://learn.microsoft.com/ja-jp/fabric/data-warehouse/share-warehouse-manage-permissions#manage-permissions)を持つ Microsoft Fabric の機能。
- レイクハウスまたはウェアハウスの SQL エンドポイントを備えた Microsoft Fabric ワークスペース。
- SQL エンドポイントへの [アクセス権限が付与](https://learn.microsoft.com/ja-jp/fabric/data-warehouse/share-warehouse-manage-permissions)されている。
- Tableau [Azure SQL Database ドライバー](https://www.tableau.com/ja-jp/support/drivers "ドライバーのダウンロード ページへのリンク")をインストールし、[Azure SQL Database](https://help.tableau.com/current/pro/desktop/ja-jp/examples_azure_sql_database.htm) のドキュメントに目を通している。

### Microsoft Fabric に接続する

1. Tableau を起動し、**\[接続\]** で **\[Azure SQL Database\]** を選択します。
2. 接続ダイアログの \[全般\] タブで、次のように入力します。
    1. サーバー: Fabric SQL エンドポイントから [SQL 接続文字列](https://learn.microsoft.com/ja-jp/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string)をコピーします。
    2. **データベース (オプション)**: Fabric のウェアハウスの名前。
    3. 認証方法を選択します  
        詳細については、「[認証方法](https://help.tableau.com/current/pro/desktop/ja-jp/examples_azure_sql_database.htm#azure-auth-method)」を参照してください。
    4. \[サインイン\] をクリックします

利用可能なテーブルが表示されます。SQL ベースの接続の場合と同じように分析を開始できます。

## Power BI に接続する

Tableau の既存の [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/ja-jp/examples_msas.htm) コネクタを使用して、Tableau を Power BI セマンティック モデルに接続することもできます。ただし、このコネクタは本番環境には推奨されておらず、Tableau ではサポートされていません。

**注:** Power BI セマンティック モデル (以前は Power BI データセットと呼ばれていました) は、SQL Server Analysis Services (SSAS) テーブル モデル上に構築され、XMLA エンドポイントを介して接続を公開します。SSAS Tabular 固有の性質、および XMLA プロトコルと SQL の非互換性による制限があるため、この方法は推奨されていません。

### はじめる前に

Fabric セマンティック モデルに接続する前に、以下の準備が整っていることを確認してください。

- ユーザー認証を構成する権限がある有効な Entra ID アカウント。詳細については、「[OAuth と最新の認証用に Azure AD を構成する](https://help.tableau.com/current/server/ja-jp/config_oauth_azure_ad.htm)」を参照してください。
- ユーザー認証を構成する権限がある有効な Entra ID アカウント。詳細については、Tableau Server ヘルプの「[OAuth 用に Azure AD を構成する](https://learn.microsoft.com/ja-jp/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string)」を参照してください。
- Microsoft Fabric 機能にパブリッシュされたコンテンツを含む Microsoft Power BI Pro ライセンス。
- Fabric ワークスペースで [XMLA エンドポイント](https://learn.microsoft.com/ja-jp/power-bi/enterprise/service-premium-connect-tools#enable-xmla-read-write)を構成済み。
- 必要なドライバーをダウンロード済み。Microsoft のクライアント ライブラリについては[こちら](https://learn.microsoft.com/ja-jp/analysis-services/client-libraries?view=asallproducts-allversions) をご参照ください。コネクタ構成の詳細については、「[Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/ja-jp/examples_msas.htm)」を参照してください。

### Power BI に接続するには、以下の手順に従ってください。

1. Fabric ワークスペースの XMLA エンドポイント接続文字列から URL をコピーします。
2. Tableau Desktop を開きます。
3. \[接続\] ペインで **\[Microsoft Analysis Services\]** コネクタを選択します。
4. 以下を入力します。
    
    1. サーバー: Fabric SQL エンドポイントから [SQL 接続文字列](https://learn.microsoft.com/ja-jp/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string)をコピーします。
    2. 認証: 認証方法を選択します。  
        **注:** Tableau は Windows 認証とユーザー名/パスワードのみをサポートしています。
5. データベース (データセット) とキューブを選択します。
    
    **注:** スキーマ解決の問題やさまざまな機能の制限が発生する可能性があります。これらは、Tableau と Power BI セマンティック モデル エンジンの間の互換性のギャップによるものです。詳細については、「[キューブ データ ソース](https://help.tableau.com/current/pro/desktop/ja-jp/cubes.htm)」を参照してください。

## 関連情報

- [Azure SQL Database](https://help.tableau.com/current/pro/desktop/ja-jp/examples_azure_sql_database.htm)
- [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/ja-jp/examples_msas.htm)
- [MSFT Fabric でのウェアハウス接続](https://learn.microsoft.com/ja-jp/fabric/data-warehouse/connectivity) (Microsoft)
- [Power BI の XMLA エンドポイント](https://learn.microsoft.com/ja-jp/power-bi/connect-data/service-xmla-endpoint-connect-ssms) (Microsoft)

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。