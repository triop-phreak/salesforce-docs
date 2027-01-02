---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: da7b889ed6c31775e0f3240b36651544619b3c343823a585609bfd86d0b6190e
title: FTP Connector を使用したディレクトリの作成の例
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/ftp-connector/1.7/ftp-create-directory.md
canonical_url: https://docs.mulesoft.com/jp/ftp-connector/1.7/ftp-create-directory
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1f3f8e50cb0d58fe5c796318bf4f0a1405a669fd68387c94630dff0df596c6c4
description: MuleSoft Documentation Site
products:
  - FTP Connector
release: "1.7"
latest: false
---
# FTP Connector を使用したディレクトリの作成の例

FTP 用 Anypoint Connector (FTP Connector) の ​**Create directory**​ 操作を使用すると、特定の名前のディレクトリを作成できます。

ディレクトリを作成する理由がすぐにコンテンツをディレクトリに書き込む、コピーする、または移動することである場合、​**\[Create parent directories (親ディレクトリを作成)\]**​ 項目を ​**TRUE**​ に設定した状態で ​**Write**​、​**Copy**​、または ​**Move**​ 操作を使用してください。

## [](#studio-で-create-directory-操作を設定する)Studio で Create Directory 操作を設定する

Studio で ​**Create directory**​ 操作を追加および設定する手順は、次のとおりです。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで「​`ftp`​」を検索し、​**\[Create directory\]**​ 操作を選択します。
2. **\[Create directory\]**​ 操作を Studio キャンバスにドラッグします。
3. 操作の設定画面の ​**\[General (一般)\]**​ タブで、​**\[Connector configuration (コネクタ設定)\]**​ 項目の横にあるプラス記号 (​**+**​) をクリックし、グローバル要素設定項目にアクセスします。
4. 接続情報を指定し、​**\[OK\]**​ をクリックします。
5. **\[Directory path (ディレクトリパス)\]**​ を、新しいディレクトリのパス名に設定します (例: `~/newFolder`​)。

![Studio の Create directory 操作の設定](/mulesoft/current/ja-jp/ftp-connector/1.7/_images/ftp-create-directory-operation.png)

**設定 XML**​ エディターでは、​`<ftp:create-directory>`​ 設定は次のように記述されます。

```xml
<ftp:create-directory doc:name="Create directory"  config-ref="FTP_Config" directoryPath="~/newFolder"/>
```

## [](#関連情報)関連情報

- [FTP Connector の例](https://docs.mulesoft.com/jp/ftp-connector/1.7/ftp-examples)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)