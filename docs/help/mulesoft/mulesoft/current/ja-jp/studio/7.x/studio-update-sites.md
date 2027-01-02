---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1771f621f94616daa4db225da28bfee88d0e0940e193810ffb172cfda7aba8eb
title: Anypoint Studio 更新サイト
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/studio-update-sites.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/studio-update-sites
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 52ed37c24c5abeaa295aca0eaa89e14d52fee9c5363ee47a550b22a9fcf0f499
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# Anypoint Studio 更新サイト

Anypoint Studio は、更新サイトを使用して、Studio 自身と埋め込みバージョンの Mule Runtime Engine と MUnit を更新します。

## [](#更新サイトへのアクセス)更新サイトへのアクセス

1. **\[Help (ヘルプ)\]**​ > ​**\[Install New Software (新規ソフトウェアをインストール)\]**​ に移動します。
2. **\[Work with (操作対象)\]**​ 項目で、いずれかの更新サイトを選択します。

### [](#他の更新サイトの追加)他の更新サイトの追加

Studio に追加コンポーネントをインストールするための新しい更新サイトを追加するための手順は次のとおりです。

1. **\[Help (ヘルプ)\]**​ > ​**\[Install New Software (新規ソフトウェアをインストール)\]**​ に移動します。
2. **\[Add…​ (追加…​)\]**​ をクリックします。
3. **\[Name (名前)\]**​ に、更新サイトを識別するための名前を入力します。
4. **\[Location (場所)\]**​ に、更新サイトの URL を入力します。
5. **\[OK\]**​ をクリックします。

### [](#ローカルの更新サイトの追加)ローカルの更新サイトの追加

ローカルの更新サイトを追加するには、更新サイトのファイル形式が JAR または ZIP であることを確認し、次の手順を完了します。

1. **\[Help (ヘルプ)\]**​ > ​**\[Install New Software (新規ソフトウェアをインストール)\]**​ に移動します。
2. **\[Add…​ (追加…​)\]**​ を選択します。
3. **\[Location (場所)\]**​ で ​**\[Archive (アーカイブ)\]**​ を選択します。
4. 更新サイトの ZIP または JAR ファイルを選択します。
5. **\[Name (名前)\]**​ に、更新サイトを識別するための名前を入力します。
6. **\[OK\]**​ を選択します。
7. 表示された手順に従って、更新サイトのインストールを完了します。

## [](#ファイアウォールを介した更新サイトへの接続の許可)ファイアウォールを介した更新サイトへの接続の許可

ファイアウォール制限のあるネットワークを使用している場合は、拡張機能をダウンロードできるように更新サイトの URL を許可する必要があります。

1. **\[Help (ヘルプ)\]**​ > ​**\[Install New Software (新規ソフトウェアをインストール)\]**​ に移動します。
2. **\[Manage…​ (管理…​)\]**​ をクリックします。 使用可能なソフトウェアのリストが表示されます。
    
    ![available software](/mulesoft/current/ja-jp/studio/7.x/_images/available-software.png)
3. **\[Location (場所)\]**​ 列の URL を、ファイアウォールの許可される URL リストに追加します。

## [](#関連情報)関連情報

- [Anypoint Platform ログイン情報の設定](https://docs.mulesoft.com/jp/studio/7.x/set-credentials-in-studio-to)
- [プロジェクトへのモジュールの追加](https://docs.mulesoft.com/jp/studio/7.x/add-modules-in-studio-to)