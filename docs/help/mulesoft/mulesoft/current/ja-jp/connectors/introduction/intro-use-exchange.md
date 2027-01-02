---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: aed3ac6bc7da381b55a8e5f2efa6abedf782e839e2b5dbf7b907c044faa5c0ed
title: Anypoint Exchange を使用してコネクタ、テンプレート、サンプルを検索する
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/connectors/introduction/intro-use-exchange.md
canonical_url: https://docs.mulesoft.com/jp/connectors/introduction/intro-use-exchange
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 646c88528a673eeac2360c5b1cbc8505013f0f69ec0cdd39b0324964fd0fe8e9
description: MuleSoft Documentation Site
products:
  - Connectors
latest: true
---
# Anypoint Exchange を使用してコネクタ、テンプレート、サンプルを検索する

Anypoint Exchange を使用して、インテグレーションアセット (コネクタ、テンプレート、サンプルなど) を検索し、アプリケーションやプロジェクトにインポートします。MuleSoft によって作成されたアセット、自分の組織の Exchange ポータルで使用できるアセット、またはパートナーやコミュニティによって作成されたアセットの参照と検索ができます。

MuleSoft の Exchange ポータルでアセットにアクセスするには、次のいずれかの操作を行います。

- [https://www.mulesoft.com/exchange/](https://www.mulesoft.com/exchange/) に移動する。
- 組織の Exchange に移動し、左のナビゲーションパネルで ​**\[Provided by MuleSoft (MuleSoft による提供)\]**​ リンクをクリックする。

自分の組織の Exchange ポータルでアセットにアクセスするには、その Exchange へのアクセス権が必要です。

Exchange でのアセットの検索についての詳細は、​[「アセット情報の検索」](https://docs.mulesoft.com/jp/exchange/to-find-info)​を参照してください。

## [](#discover-add-connectors)コネクタを検索して Studio プロジェクトに追加する

コネクタを検索するには、Exchange から検索を開始するか、Anypoint Studio プロジェクト内から Exchange にアクセスします。

- Exchange から開始して、MuleSoft によって提供されるすべてまたは一部のコネクタのリストを表示する。そこから、Studio にコネクタをダウンロードできます。
- Studio プロジェクト内から Exchange にアクセスし、ユースケースに該当するテンプレートを検索する。

### [](#mulesoft-によって提供されるコネクタを検索する)MuleSoft によって提供されるコネクタを検索する

Exchange を MuleSoft によって作成されたすべてまたは一部のコネクタを検索するための開始点として使用する手順は、次のとおりです。

1. [Exchange にアクセス](https://www.mulesoft.com/exchange/)​します。
2. 画面の左側にある ​**\[All assets (すべてのアセット)\]**​ で ​**\[Provided by MuleSoft (MuleSoft による提供)\]**​ をクリックします。
3. 検索バーの左にあるドロップダウンリストで ​**\[Connectors (コネクタ)\]**​ を選択します。
4. コネクタのリストを絞り込むには、検索項目にテキストを追加します。
    
    たとえば、「​`Salesforce`​」と入力すると、検索ですべての Salesforce Connector が返されます。
5. コネクタをクリックしてその詳細を表示します。

### [](#import-connector-studio)Studio プロジェクトにコネクタをインポートする

コネクタを Studio プロジェクトにインポートする手順は、次のとおりです。

1. Studio で Mule プロジェクトを作成します。
2. \[Mule Palette (Mule パレット)\] ビューで、​**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ で、検索項目にコネクタ名を入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ で、そのコネクタ名をクリックします。
5. **\[Add (追加)\]**​ をクリックします。
6. **\[Finish (完了)\]**​ をクリックします。

### [](#次のステップ)次のステップ

コネクタのユーザーガイドの手順に従って、Studio でコネクタを設定します。

## [](#discover-add-templates)テンプレートを検索して Studio に追加する

テンプレートは、該当するユースケースの開始点として使用できる事前作成済みのプロジェクトです。多くのテンプレートには、1 つ以上のコネクタ設定が含まれます。

テンプレートを検索するには、Exchange から開始するか、Studio 内から Exchange にアクセスします。

- Exchange から開始して、MuleSoft によって提供されるすべてまたは一部のテンプレートのリストを表示する。そこから、Studio にテンプレートをダウンロードできます。
- Studio 内から Exchange にアクセスし、ユースケースに合ったテンプレートを検索する。

Exchange でテンプレートを検索すると、関連するコネクタのランディングページに次の情報が表示されます。

- テンプレートの機能の概要
- テンプレートを使用する場合の前提条件
- テンプレートの設定手順

### [](#mulesoft-テンプレートを検索する)MuleSoft テンプレートを検索する

Exchange を MuleSoft によって提供されるテンプレートを検索するための開始点として使用する手順は、次のとおりです。

1. [Exchange にログイン](https://www.mulesoft.com/exchange/)​します。
2. 画面の左側にある ​**\[All assets (すべてのアセット)\]**​ で ​**\[Provided by MuleSoft (MuleSoft による提供)\]**​ をクリックします。
3. 検索バーの左にあるドロップダウンリストで ​**\[Templates (テンプレート)\]**​ を選択します。
4. テンプレートのリストを絞り込むには、検索項目にテキストを追加します。
    
    たとえば、「​`Salesforce template`​」と入力すると、検索で Salesforce Connector を使用するすべてのテンプレートが返されます。
5. テンプレートをクリックしてその詳細を表示します。
    
    すべてのテンプレートを Studio にダウンロードするには、画面の右上にある ​**\[Download (ダウンロード)\]**​ をクリックします。テンプレートをダウンロードするには、Anypoint Platform にログインする必要があります。
    
    テンプレートは、​`.jar`​ ファイルとしてダウンロードされます。

### [](#import-downloaded-template-studio)ダウンロードしたテンプレートを Studio にインポートする

Exchange からテンプレートをダウンロードした場合、ダウンロードした ​`.jar`​ ファイルを Studio にインポートできます。

1. Studio から、​**\[File (ファイル)\] > \[Import (インポート)\]**​ を選択します。
2. インポートウィザードで、​**Anypoint Studio**​ フォルダーを展開します。
3. **\[Packaged mule application (.jar) (パッケージ化された Mule アプリケーション (.jar))\]**​ を選択し、​**\[Next (次へ)\]**​ をクリックします。
4. **\[File (ファイル)\]**​ 項目で、必要に応じてファイルの名前を入力します。
5. 省略記号 (\[…\]) ボタンをクリックします。
6. インポートする ​`.jar`​ ファイルを選択します。
7. **\[Open (開く)\]**​ をクリックします。
    
    新しい Studio プロジェクトとしてテンプレートが Studio にインポートされます。

### [](#import-downloaded-templates-studio)テンプレートを Studio に直接追加する

Studio で作業している場合、Exchange からテンプレートを直接インポートできます。

1. Studio から、Studio タスクバーの左上にある Exchange アイコン ​**(X)**​ をクリックします。
2. Anypoint Platform ユーザー名とパスワードを使用して、Exchange にログインします。
3. テンプレートを直接検索するか、関連するコネクタのランディングページのテンプレートリンクにアクセスしてテンプレートを検索します。
4. テンプレートを選択し、​**\[Open (開く)\]**​ をクリックします。
    
    新しい Studio プロジェクトとしてテンプレートが Studio にインポートされます。

### [](#次のステップ-2)次のステップ

Exchange のテンプレートのランディングページの手順に従って、テンプレートを使用します。

## [](#discover-add-examples)サンプルを検索して Studio に追加する

サンプルは、ユースケースまたはソリューションを処理する方法を示す Studio プロジェクトです。多くのサンプルには、1 つ以上のコネクタ設定が含まれます。サンプルを見つけたら、Studio にインポートして実行できます。

サンプルを検索するには、Exchange から開始するか、Studio プロジェクト内から Exchange にアクセスします。

- Exchange から開始して、MuleSoft によって提供されるすべてまたは一部のサンプルのリストを表示する。そこから、Studio にダウンロードしたサンプルを表示できます。
- Studio から Exchange にアクセスし、プロジェクトのユースケースに合ったサンプルを検索する。

Exchange でサンプルを検索すると、ランディングページにサンプルをセットアップおよび実行する方法の説明が表示されます。

### [](#mulesoft-サンプルを検索する)MuleSoft サンプルを検索する

Exchange を MuleSoft によって提供されるサンプルを検索するための開始点として使用する手順は、次のとおりです。

1. Anypoint ユーザー名とパスワードを使用して、Exchange にログインします。
2. 画面の左側にある ​**\[All assets (すべてのアセット)\]**​ で ​**\[Provided by MuleSoft (MuleSoft による提供)\]**​ をクリックします。
3. 検索バーの左にあるドロップダウンリストで ​**\[Examples (サンプル)\]**​ を選択します。
4. サンプルのリストを絞り込むには、検索項目に該当するテキストを入力します。
    
    たとえば、「​`Salesforce Connector`​」と入力すると、検索で Salesforce Connector を使用するすべてのサンプルが返されます。
5. サンプルをクリックしてその詳細を表示します。
6. Studio で使用するサンプルをダウンロードするには、画面の右上にある ​**\[Download (ダウンロード)\]**​ をクリックします。
    
    ファイルは、​`.jar`​ ファイルとしてダウンロードされます。

### [](#ダウンロードしたサンプルを-studio-にインポートする)ダウンロードしたサンプルを Studio にインポートする

Exchange からサンプルをダウンロードした場合、ダウンロードした ​`.jar`​ ファイルを Studio にインポートし、新しいプロジェクトを作成できます。

1. Studio から、​**\[File (ファイル)\] > \[Import (インポート)\]**​ を選択します。
2. インポートウィザードで、​**Anypoint Studio**​ フォルダーを展開します。
3. **\[Packaged mule application (.jar) (パッケージ化された Mule アプリケーション (.jar))\]**​ を選択し、​**\[Next (次へ)\]**​ をクリックします。
4. **\[File (ファイル)\]**​ 項目で、必要に応じてファイルの名前を入力します。
5. 省略記号 (\[…\]) ボタンをクリックします。
6. インポートする ​`.jar`​ ファイルを選択します。
7. **\[Open (開く)\]**​ をクリックします。
    
    新しい Studio プロジェクトとしてサンプルが Studio にインポートされます。

### [](#studio-にサンプルを直接追加する)Studio にサンプルを直接追加する

Studio で作業している場合、Exchange からサンプルを直接インポートできます。

1. Studio から、Studio タスクバーの左上にある Exchange アイコン ​**(X)**​ をクリックします。
2. Anypoint Platform ユーザー名とパスワードを使用して、Exchange にログインします。
3. サンプルを検索します。
4. サンプルを選択し、​**\[Open (開く)\]**​ をクリックします。
    
    新しい Studio プロジェクトとしてサンプルが Studio にインポートされます。

### [](#次のステップ-3)次のステップ

Exchange のサンプルのランディングページの手順に従って、サンプルをセットアップおよび実行します。

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com)