---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5d3b931083253c58655d77ad1db31c96b4bf2051d8eaf927b8dad960a3fce620
title: File Connector
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/file-connector/1.3/index.md
canonical_url: https://docs.mulesoft.com/jp/file-connector/1.3/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 27f4d7e42e81daa09fecf6cbce065d9e1549c695559dd3ffed9bef4f8005729d
description: MuleSoft Documentation Site
products:
  - File Connector
release: "1.3"
latest: false
---
# File Connector

File Connector v1.3

ファイル用 Anypoint Connector (File Connector) は、ローカルにマウントされたファイルシステムのファイルとフォルダーを処理します。この主な機能は次のとおりです。

- ファイルの読み取りやディレクトリの内容の完全なリストの作成をオンデマンドで実行する機能。
- 一般的な FTP 操作のサポート (ディレクトリの作成、ファイルのコピー、移動、名前変更、削除など)。
- ファイルのロックのサポート。
- ファイル一致機能。
- File Connector および SFTP Connector と完全に一致する設計。各コネクタで同じ操作セットを使用できます。

エラー条件についての詳細は、​[File Connector リファレンス](https://docs.mulesoft.com/jp/file-connector/1.3/file-documentation)​を参照してください。

リリースノート: [File Connector リリースノート](https://docs.mulesoft.com/jp/release-notes/connector/connector-file)​  
Exchange: [File Connector](https://www.mulesoft.com/exchange/org.mule.connectors/mule-file-connector/)

## [](#connection_settings)File Connector の設定

File Connector は、必ずしも設定を必要としません。ただし、設定を定義することをお勧めします。重要な設定パラメーターは作業ディレクトリ (​`workingDir`​) です。これは、このコネクタで指定するすべての相対パスのルートとして処理されるディレクトリへのパスです。作業ディレクトリを指定しない場合、コネクタ設定のデフォルトの ​`user.home`​ システムプロパティの値になります。システムプロパティが設定されていない場合、コネクタは初期化に失敗します。

ファイルの書き込み時に使用するデフォルトの文字コードも設定できます。デフォルトは、Mule Runtime のデフォルトの文字コードです。設定を参照せずに File Connector の操作を使用する場合、操作ではデフォルト値が使用されます。

次の例では、File Connector の作業ディレクトリを設定します。

```xml
<file:config name="File_Config">
  <file:connection workingDir="/Users/me/myfiles" />
</file:config>
```

## [](#属性)属性

ファイルを読み取るまたはファイルのリストを作成する場合、コネクタではファイルメタデータ (ファイル名、フルパス、サイズ、タイムスタンプなど) が提供されます。コネクタは Mule メッセージ属性を使用してこの情報にアクセスします。

## [](#pom-ファイル情報)POM ファイル情報

```xml
<dependency>
  <groupId>org.mule.connectors</groupId>
  <artifactId>mule-file-connector</artifactId>
  <version>x.x.x</version>
  <classifier>mule-plugin</classifier>
</dependency>
```

`x.x.x`​ を使用しているコネクタに対応するバージョンに置き換えます。バージョンを指定するには、Anypoint Exchange で [File Connector](https://www.mulesoft.com/exchange/org.mule.connectors/mule-file-connector/)​ を参照して ​**\[Dependency Snippets (連動関係スニペット)\]**​ をクリックします。

## [](#see_also)関連情報

- [File Connector ドキュメントリファレンス](https://docs.mulesoft.com/jp/file-connector/1.3/file-documentation)
- [ファイルの読み取り](https://docs.mulesoft.com/jp/file-connector/1.3/file-read)
- [ファイルの書き込み](https://docs.mulesoft.com/jp/file-connector/1.3/file-write)
- [ファイルのリストの作成](https://docs.mulesoft.com/jp/file-connector/1.3/file-list)
- [新規ファイルまたは変更されたファイルのリスン](https://docs.mulesoft.com/jp/file-connector/1.3/file-on-new-file)
- [ファイルのコピーまたは移動](https://docs.mulesoft.com/jp/file-connector/1.3/file-copy-move)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)