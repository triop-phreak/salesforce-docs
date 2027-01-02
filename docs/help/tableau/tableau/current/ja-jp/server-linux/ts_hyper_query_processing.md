---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df55d0858cb5dec3329a43f5518cfe47cc649386fd4c25be4ada6519281586a7
title: Hyper Query Processing (ベータ版)
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/ts_hyper_query_processing.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/ts_hyper_query_processing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 083365a9f03ce854a0efe905b2add4de54d607034dfc0abfa4ed31b9fa282b82
description: Understand and enable Hyper Query Processing (Beta) for the CDP connector.
---
[メイン コンテンツに進む](#main-content)

# Hyper Query Processing (ベータ版)

**注:** Hyper Query Processing はベータ リリースであり、一般リリース前に名前が変更される可能性があります。

現在、Customer Data Platform (CDP) コネクタは、Hyper Query Processing エンジンを使用しています。このエンジンは、高速なデータ クエリ処理によるインタラクティブな分析をサポートし、データへの接続エクスペリエンスを簡素化することによりデータ探索をスピードアップします。また、ライブ接続と Tableau データ抽出を使用して Tableau から顧客データ プラットフォーム データをクエリする際のクエリ時間を短縮します。

> [!IMPORTANT]
> 
> **ベータ機能:** Hyper Query Processing のベータ機能は、追加機能を無料で提供します。このサービスは、ご自身の裁量で試すことができます。ベータ版サービスの使用には、「[Agreements and Terms (契約条件)](https://www.salesforce.com/company/legal/agreements/)」に記載されている該当するベータ版サービス条件が適用されます。

## Tableau Server で Hyper Query Processing を有効にする

Hyper Query Processing を有効にするには、次のステップを実行します。

1.Salesforce CDP に接続します。

2.画面の指示に従って hyper jdbc ドライバーをインストールします。

`-Salesforce-cdp-hyper-beta-1.15.0.jar` または、[ここ](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases)から .jar ファイルをダウンロードします。

3.ご利用のシステムに応じて、ダウンロードしたファイルを次のいずれかのディレクトリ パスに移動します。

Windows - `C:\Program Files\Tableau\Drivers`

macOS - `/Users/[user]/Library/Tableau/Drivers`

4.ドライバーを正しいパスに移動したら、もう一度接続します。これで、Tableau Server で Customer Data Platform コネクタを使用できます。

**注:** Hyper Query Processing のサポートはベータ リリースであり、Tableau Server で利用できます。Tableau Desktop と Tableau Online は 2022 年 12 月からサポートされます。これらの日付は変更される場合があります。

### 関連項目

- Tableau ヘルプ: [Salesforce CDP への Tableau Server の接続](https://help.tableau.com/current/server-linux/ja-jp/config_oauth_sfdc_cdp.htm)
- Salesforce ヘルプ: [顧客データ プラットフォームで Tableau を設定する](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=ja_JP)
- Salesforce ヘルプ: [Tableau で顧客データ プラットフォームを有効にする](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5&language=ja_JP)
- Salesforce ヘルプ: [Tableau で顧客データ プラットフォーム データを使用する](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=ja_JP)