---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6bfcc490535633245a49cb234b5f7a153a03add176bd48a335eb1437aab5d9ba
title: FTP Connector を使用したファイルの書き込みの例
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/ftp-connector/1.8/ftp-write.md
canonical_url: https://docs.mulesoft.com/jp/ftp-connector/1.8/ftp-write
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 98f4a1c62e4ed4407cd23f61793a8fec6d23efc39e5dd7f7b2d73bae223a2d24
description: MuleSoft Documentation Site
products:
  - FTP Connector
release: "1.8"
latest: false
---
# FTP Connector を使用したファイルの書き込みの例

FTP 用 Anypoint Connector (FTP Connector) の ​**Write**​ 操作では、コンテンツを特定のパスにオンデマンドで書き込むことができます。

## [](#studio-で-write-操作を設定する)Studio で Write 操作を設定する

Studio で ​**Write**​ 操作を追加および設定する手順は、次のとおりです。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、「​`ftp`​」を検索して ​**\[Write\]**​ を選択します。
2. **\[Write\]**​ 操作を Studio キャンバスにドラッグします。
3. 操作の設定画面の ​**\[General (一般)\]**​ タブで、​**\[Connector configuration (コネクタ設定)\]**​ の横にあるプラス記号 (+) をクリックし、グローバル要素設定項目にアクセスします。
4. 接続情報を指定し、​**\[OK\]**​ をクリックします。
5. **\[General (一般)\]**​ タブで、​**\[Path (パス)\]**​ を ​`output.csv`​ に設定し、書き込むファイルのパスを設定します。 デフォルトでは、コネクタはメッセージペイロードに含まれるものをすべて書き込みます。

![Studio の Write 操作の設定](/mulesoft/current/ja-jp/ftp-connector/1.8/_images/ftp-write-config.png)

**設定 XML**​ エディターでは、​`<ftp:write>`​ 設定は次のように記述されます。

```xml
<ftp:write path="output.csv" />
```

## [](#埋め込み-dataweave-変換の使用)埋め込み DataWeave 変換の使用

**Write**​ 操作の前に ​**\[Transform Message\]**​ コンポーネントを配置した場合、メッセージペイロードが変更され、​**Write**​ 操作の後に配置した操作に影響します。そのため、ペイロードの形式が異なり、書き込む前に形式を変換する必要がある場合、​**Write**​ 設定の ​**\[Content (コンテンツ)\]**​ 内に変換を配置することで、送信中のメッセージに影響を与えずに、書き込まれるコンテンツを生成できます。

次の例では、​**DataWeave**​ 変換を ​**\[Content (コンテンツ)\]**​ に配置しています。

![Studio の \[General (一般)\] 設定の \[Content (コンテンツ)\] 項目の DataWeave 変換](_images/ftp-write-content.png)

**設定 XML**​ エディターでは、設定は次のように記述されます。

```xml
<ftp:write path="output.csv">
  <ftp:content>#[%dw 2.0
                   output application/csv
                   ---
                   payload.customers.email
                  ]
  </ftp:content>
</ftp:write>
```

## [](#ディレクトリへの書き込み)ディレクトリへの書き込み

デフォルトでは、存在しないディレクトリを ​**\[Path (パス)\]**​ に設定すると、​**Write**​ 操作は失敗します。欠落しているディレクトリが自動的に作成されるように ​**\[Create parent directories (親ディレクトリを作成)\]**​ を ​**\[True (デフォルト)\]**​ に設定します。

次の例で、​**\[Path (パス)\]**​ で設定されている ​`a`​、​`b`​、​`c`​ ディレクトリのいずれかが存在しない場合、コネクタによって作成されます。

![Studio でのディレクトリへの書き込みの \[General (一般)\] 設定](_images/ftp-write-directories.png)

**設定 XML**​ エディターでは、設定は次のように記述されます。

```xml
<ftp:write path="a/b/c/myFile.txt" />
```

## [](#既存のファイルへの書き込み)既存のファイルへの書き込み

コンテンツをファイルの書き込む場合、​**\[Write Mode (書き込みモード)\]**​ を次のいずれかのモードに設定します。

- **OVERWRITE (デフォルト)**​  
    ファイルが存在する場合、ファイルを完全に上書きします。
- **APPEND**​  
    ファイルが存在する場合、コンテンツを既存のファイルの最後に追加します。
- **CREATE\_NEW**​  
    新しいファイルを作成します。ファイルがすでに存在する場合、エラーが発生します。

## [](#ロック)ロック

**Write**​ 操作では、​**Read**​ 操作に似たロックがサポートされます。主な違いは、​**Write**​ 操作の終了後にロックが自動的にリリースされることです。​**\[Lock (ロック)\]**​ を次のいずれかのモードに設定します。

- **TRUE**
- **FALSE (デフォルト)**

## [](#関連情報)関連情報

- [FTP Connector の例](https://docs.mulesoft.com/jp/ftp-connector/1.8/ftp-examples)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)