---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cae7add13ceecc2bf09c1bbce9e27b02d50c7a8e13bd0340f05ffe6a85227e36
title: Tableau Exchange からパートナーが作成したコネクタを使用する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/gallery_connectors.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/gallery_connectors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 241f9ad3a14b902c7283658730f03fd0ed492773ca0fe13abe5906f37ec51c17
description: Find, install, and use partner-built connectors from the Tableau Exchange.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# Tableau Exchange からパートナーが作成したコネクタを使用する

Tableau Desktop には、パートナーが作成およびサポートしているコネクタが多数用意されており、それらを Tableau Exchange で選択できます。

独自のコネクタを作成して Tableau Exchange に提出する方法についての詳細は、「[「Tableau コネクタ SDK を使用して構築されたコネクタ プラグイン](https://help.tableau.com/current/pro/desktop/ja-jp/examples_connector_sdk.htm)」を参照してください。

## パートナーが作成した接続を選択してインストールする

パートナーが作成したコネクタ、またはその他のカスタム コネクタは、\[接続\] ペインから利用できます。これらのコネクタは \[追加の接続\] に表示され、[Tableau Exchange コネクタ](https://extensiongallery.tableau.com/connectors)ページからも利用できます。

1. 左側のペインで、\[接続\] をクリックします。
2. \[接続\] ペインの \[追加の接続\] セクションから、使用するコネクタをクリックします。
3. \[Tableau をインストールして再起動する\] をクリックします。
    
    コネクタがインストールされると、\[接続\] ペインの **\[サーバーへ\]** セクションにコネクタが表示されます。

**注**: コネクタを読み込めないという警告が表示された場合は、[Tableau Exchange コネクタ](https://extensiongallery.tableau.com/connectors) ページから必要な .taco ファイルをインストールします。ドライバーをインストールするよう求められたら、[Tableau Exchange](https://extensiongallery.tableau.com/connectors) にアクセスしてドライバーのダウンロード手順とダウンロードする場所を確認してください。

## 接続する

Tableau Exchange からインストールしたコネクタを使用してデータに接続するには、次の手順を実行します。

1. Tableau を起動し、\[接続\] の下で、インストールしたコネクタの名前を選択します。データ接続の完全なリストについては、\[サーバーへ\] の \[詳細\] を選択します。
2. 接続に必要な情報を入力します。
    
    表またはスキーマ名が表示されていない場合、検索アイコンをクリックするかテキスト ボックスに名前を入力して検索アイコンをクリックしてから、名前を選択します。

## データを操作する

パートナーが作成したコネクタを使用してデータに接続すると、Tableau でサポートされているコネクタと同じ機能が提供されます。データに接続したら、次の操作が行えます。

- [データ ソースを定義する](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm)
- [データを視覚化する](https://help.tableau.com/current/pro/desktop/ja-jp/getstarted_buildmanual_ex1basic.htm)
- [サーバーにパブリッシュする](https://help.tableau.com/current/pro/desktop/ja-jp/publish_overview.htm) (サーバーにコネクタがインストールされている場合)

**注:** パートナーが作成したコネクタでは、現在、Tableau Cloud へのパブリッシュはサポートされていません。

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/public/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/public/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。

- [Tableau コネクタ SDK を使用して構築されたコネクタ](https://help.tableau.com/current/pro/desktop/ja-jp/examples_connector_sdk.htm) - 独自のコネクタを作成し、Tableau Exchange に提出します。

## このセクションの他の記事