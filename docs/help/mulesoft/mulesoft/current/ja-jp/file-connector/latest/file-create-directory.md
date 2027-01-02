---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 42676cfc68839382e196ee204a3ff9400bdf074aba98214955d1533ae9c6a347
title: File Connector を使用したディレクトリの作成の例
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/file-connector/latest/file-create-directory.md
canonical_url: https://docs.mulesoft.com/jp/file-connector/latest/file-create-directory
source_site: docs.mulesoft.com
content_type: documentation
content_hash: feb978eac1069a5c6b285d72114b97fcea224a1dfa6a9d0158677a3261935887
description: MuleSoft Documentation Site
products:
  - File Connector
release: "1.5"
latest: true
---
# File Connector を使用したディレクトリの作成の例

ファイル用 Anypoint Connector (File Connector) の ​**Create directory**​ 操作を使用すれば、特定の名前のディレクトリを作成できます。

ディレクトリを作成する理由がすぐにコンテンツをディレクトリに書き込む、コピーする、または移動することである場合、​**\[Create parent directories (親ディレクトリを作成)\]**​ 項目を ​**TRUE**​ に設定した状態で ​**Write**​、​**Copy**​、または ​**Move**​ 操作を使用してください。

## [](#studio-で-create-directory-操作を設定する)Studio で Create Directory 操作を設定する

Studio で ​**Create directory**​ 操作を追加および設定する手順は、次のとおりです。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで「​`file`​」を検索し、​**\[Create directory\]**​ 操作を選択します。
2. **\[Create directory\]**​ 操作を Studio キャンバスにドラッグします。
3. 操作の設定画面の ​**\[General (一般)\]**​ タブで、​**\[Connector configuration (コネクタ設定)\]**​ 項目の横にあるプラス記号 (​**+**​) をクリックし、グローバル要素設定項目にアクセスします。
4. 接続情報を指定し、​**\[OK\]**​ をクリックします。
5. **\[Directory path (ディレクトリパス)\]**​ を、新しいディレクトリのパス名に設定します (例: `~/newFolder`​)。

![Studio の Create directory 操作の設定](/mulesoft/current/ja-jp/file-connector/latest/_images/file-create-directory-operation.png)

**設定 XML**​ エディターでは、​`<file:create-directory>`​ 設定は次のように記述されます。

```xml
<file:create-directory doc:name="Create directory"  config-ref="File_Config" directoryPath="~/newFolder"/>
```

## [](#関連情報)関連情報

- [File Connector の例](https://docs.mulesoft.com/jp/file-connector/latest/file-examples)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)