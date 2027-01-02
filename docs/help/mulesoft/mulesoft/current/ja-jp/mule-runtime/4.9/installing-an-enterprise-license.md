---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 854b5ced9c22b8233871945fa5fa748881495257cc886c663dc5d6cc49172db3
title: Enterprise ライセンスのインストール
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.9/installing-an-enterprise-license.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.9/installing-an-enterprise-license
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 78769229f68a9bdb7522f79d7d1a581f1776789589ac84d9bc4684a2dbadc6ee
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.9"
latest: false
---
# Enterprise ライセンスのインストール

Mule Runtime Engine (Mule) Enterprise Edition (EE) のトライアルバージョンは、評価目的で提供されています。Enterprise のトライアルライセンスは、Mule と Anypoint Studio について知るには最適ですが、Mule の使用に制限があり、本番ユーザーには適していません。

Mule Runtime を本番環境で使用する前に、次の手順を実行してトライアルでない ​**Enterprise ライセンス**​を取得してインストールしてください。

1. MuleSoft アカウント担当者または [MuleSoft 営業チーム](http://www.mulesoft.com/contact)​に連絡して、​`license.lic`​ ファイルの形式で ​**Enterprise ライセンス**​を取得します。
2. インストールする前に、以前のライセンスを ​`$MULE_HOME`​ ディレクトリから削除することをお勧めします。
    
    1. `$MULE_HOME/conf/`​ に移動します。
    2. 既存の ​`muleLicenseKey.lic`​ ファイルを削除します。
3. 複数のプラットフォームにライセンスをインストールする場合は、続行する前に新しい ​`license.lic`​ ファイルを別の場所にバックアップします。
4. Mule サーバーが​**停止済み (実行していない)**​ であることを確認してから、システムのターミナルまたはコマンドラインを開きます。
5. `mule -installLicense`​ コマンドを実行する前に ​`JAVA_HOME`​ 環境変数を設定します。
    
    1. **Mac/Unix/Linux**​ で ​`JAVA_HOME`​ が自動検出されない場合、問題を回避するためにそれを設定します。
    2. **Windows**​ で ​`JAVA_HOME`​ が設定されていない場合、ライセンスインストールに失敗します。
6. ライセンスインストールコマンドを実行します。
    
    1. **Mac/Unix/Linux**​ では、​`$MULE_HOME/bin`​ ディレクトリから ​`mule -installLicense ~/license.lic`​ を実行します。
    2. **Windows**​ では、​`license.lic`​ ファイルを ​`\bin`​ フォルダーにコピーしてから、コマンドラインで ​`mule.bat -installLicense license.lic`​ を実行します。
7. `$MULE_HOME/conf`​ ディレクトリに ​`muleLicenseKey.lic`​ という新しいファイルが保存されます。これによって、ライセンスがインストールされたことが示されます。
8. もう一度、通常の方法で Mule サーバーを​**起動します**​。

## [](#enterprise-edition-ライセンスの確認または削除)Enterprise Edition ライセンスの確認または削除

Mule サーバーが​**停止済み**​であることを確認してから、システムのターミナルまたはコマンドラインを開きます。

- Enterprise ライセンスが正常にインストールされたことを確認するには、次のコマンドを実行します。
    
    `mule -verifyLicense`
    
    コマンドの出力:
    
    ```xml
    License information Evaluation = false, Expiration Date = Tue May 19 00:00:00 UTC 2025, Contact Name = John Doe, Contact Email Address = john.doe@company.com, Contact Telephone = 00000000, Contact Company = Local Global Ltd, Contact Country = US, Entitlements = clustering,api-gateway
    ```
- 以前にインストールしたライセンスをアンインストールするには、次のコマンドを実行します。
    
    `mule -unInstallLicense`
    
    ライセンスのインストールが失敗し、手動で ​`$MULE_HOME/conf/muleLicenseKey.lic`​ を削除する必要があることがあります。
- インストール前にライセンスを検証するには、次のコマンドを実行します。
    
    `mule -verifyLicenseDetails [path_to_license]`
    
    このコマンドでは、​`mule -verifyLicense`​ と同じ情報が出力されます。

## [](#ライセンスキーファイルのダウンロード)ライセンスキーファイルのダウンロード

1. ログイン情報を使用して、​[https://help.mulesoft.com](https://help.mulesoft.com) にある MuleSoft サポートポータルにログインします。ログイン情報を持っていない場合は、カスタマーサクセスマネージャーにお問い合わせください。
2. MuleSoft ヘルプセンターホームページのナビゲーションメニューにある ​**\[Support (サポート)\]**​ タブをクリックします。
3. ページの中ほどにある ​**\[Subscriptions (サブスクリプション)\]**​ タブをクリックします。
4. ライセンスキーの対象となるサブスクリプションの ​**\[Subscription Name (サブスクリプション名)\]**​ をクリックします。\[Subscription Name (サブスクリプション名)\] (右から 2 番目の列) をクリックする必要があることに注意してください。そうしないと、適切なページに移動できません。
5. ページの一番下の右側にある ​**\[License ID (ライセンス ID)\]**​ をクリックします。
6. ページ先頭の右側にある \[Notes & Attachments (メモ & 添付ファイル)\] で ​**License Key**​ ファイルをクリックします。

## [](#埋め込まれた-mule-への-enterprise-ライセンスのインストール)埋め込まれた Mule への Enterprise ライセンスのインストール

本番環境にはお勧めしませんが、Studio にバンドルされている Mule に Enterprise ライセンスをインストールすることもできます。

1. Mule Enterprise Edition をダウンロードしてインストールします。
2. アカウント担当者または [MuleSoft 営業チーム](http://www.mulesoft.com/contact)​に連絡して、​`license.lic`​ ファイルの形式で ​**Enterprise Edition ライセンス**​を取得します。
3. 上記の手順を最初のステップから実行して、Mule Enterprise Edition に新しいライセンスをインストールします。
4. `$MULE_HOME/conf`​ ディレクトリから、保存された新しいライセンスファイル ​`muleLicenseKey.lic`​ をコピーします。
5. `muleLicenseKey.lic`​ ファイルを Studio にバンドルされた Mule の埋め込みアプリケーションのクラスパスに貼り付けます。

## [](#製品ライセンスのインストール)製品ライセンスのインストール

SAP Connector またはその他の Premium Connector を使用するには、製品ライセンスを取得してインストールする必要があります。アカウント担当者または [MuleSoft 営業チーム](http://www.mulesoft.com/contact)​に連絡して、上記のいずれかの製品のライセンスを取得します。

<table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content"><a href="https://repository.mulesoft.org/nexus-ee/content/repositories/releases-ee/">MuleSoft Enterprise Maven カスタマーリポジトリ</a>​では、トライアルバージョンやコミュニティバージョンに含まれていない Mule Enterprise のモジュール、コネクタ、その他のコンポーネントにアクセスできます。詳細は、​<a href="https://docs.mulesoft.com/jp/mule-runtime/4.9/mmp-concept" class="xref page">「Mule Maven プラグイン」</a>​を参照してください。</td></tr></tbody></table>

## [](#関連情報)関連情報

- [Mule のコンポーネント](https://docs.mulesoft.com/jp/mule-runtime/4.9/mule-components)