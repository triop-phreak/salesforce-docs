---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e1c1500724cd6f4f1ce6bc790fa92b3dbcf68a9762c82334a216a4c79d58e5ed
title: SFTP Connector を使用したファイルの書き込みの例
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/sftp-connector/2.4/sftp-write.md
canonical_url: https://docs.mulesoft.com/jp/sftp-connector/2.4/sftp-write
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 344fa4a2705a2391eee024e0aa084fb97eb92d53c93f9a35f215d435f365b7dd
description: MuleSoft Documentation Site
products:
  - SFTP Connector
release: "2.4"
latest: false
---
# SFTP Connector を使用したファイルの書き込みの例

SFTP 用 Anypoint Connector (SFTP Connector) の ​**Write**​ 操作では、コンテンツを特定のパスにオンデマンドで書き込みます。

## [](#studio-で-write-操作を設定する)Studio で Write 操作を設定する

Studio で ​**Write**​ 操作を追加および設定する手順は、次のとおりです。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで「​`sftp`​」を検索し、​**\[Write\]**​ 操作を選択します。
2. **\[Write\]**​ 操作を Studio キャンバスにドラッグします。
3. 操作の設定画面の ​**\[General (一般)\]**​ タブで、​**\[Connector configuration (コネクタ設定)\]**​ 項目の横にあるプラス記号 (​**+**​) をクリックし、グローバル要素設定項目にアクセスします。
4. 接続情報を指定し、​**\[OK\]**​ をクリックします。
5. **\[General (一般)\]**​ タブで、​**\[Path (パス)\]**​ 項目を ​`output.csv`​ に設定し、書き込むファイルのパスを設定します。  
    デフォルトでは、コネクタはメッセージペイロードに含まれるものをすべて書き込みます。

![Studio の Write 操作の設定](/mulesoft/current/ja-jp/sftp-connector/2.4/_images/sftp-write-operation-1.png)

**設定 XML**​ エディターでは、​`<sftp:write>`​ 設定は次のように記述されます。

```xml
<sftp:write path="output.csv" />
```

## [](#埋め込み-dataweave-変換の使用)埋め込み DataWeave 変換の使用

**Write**​ 操作の前に ​**\[Transform Message\]**​ コンポーネントを配置した場合、メッセージペイロードが変更され、​**Write**​ 操作の後に配置した操作に影響します。 そのため、ペイロードの形式が異なり、書き込む前に形式を変換する必要がある場合、​**Write**​ 操作の ​**\[Content (コンテンツ)\]**​ 項目内に変換を配置することで、送信中のメッセージに影響を与えずに、書き込まれるコンテンツを生成できます。

次の例では、DataWeave 変換を ​**\[Content (コンテンツ)\]**​ 項目に配置しています。

![「Content (コンテンツ)」 項目が指定されている Studio の Write 操作](/mulesoft/current/ja-jp/sftp-connector/2.4/_images/sftp-write-operation-2.png)

**設定 XML**​ エディターでは、設定は次のように記述されます。

```xml
<sftp:write path="output.csv">
  <sftp:content>#[%dw 2.0
                   output application/csv
                   ---
                   payload.customers.email
                  ]
  </sftp:content>
</sftp:write>
```

## [](#ディレクトリへの書き込み)ディレクトリへの書き込み

**\[Path (パス)\]**​ 項目で存在していないディレクトリを設定した場合、​**Write**​ 操作はデフォルトで失敗するため、​**\[Create parent directories (親ディレクトリを作成)\]**​ 項目を ​**True (デフォルト)**​ に設定して欠落しているディレクトリが自動的に作成されるようにしてください。

次の例は、​**\[Path (パス)\]**​ 項目で設定されている ​`a`​、​`b`​、​`c`​ ディレクトリのいずれかが存在しない場合、コネクタによって作成されることを示しています。

![「Create parent directories (親ディレクトリを作成)」 が指定されている Write 操作の設定](/mulesoft/current/ja-jp/sftp-connector/2.4/_images/sftp-write-operation-3.png)

**設定 XML**​ エディターでは、設定は次のように記述されます。

```xml
<sftp:write path="a/b/c/myFile.txt" />
```

## [](#write-strategy)書き込み戦略の使用

**\[Write strategy (書き込み戦略)\]**​ 項目を使用して、ファイルを書き込む戦略を設定します。次のいずれかの戦略を選択するように項目を設定できます。

- `STANDARD`  
    これは、​`APPEND`​、​`OVERWRITE`​、​`CREATE_NEW`​ モードで使用できるデフォルト戦略です。
- `CUSTOM`  
    この戦略を使用すると、特に書き込みモードを直接サポートしない古い SFTP サーバーの場合のみ、サーバーが ​`APPEND`​ モードでファイルを書き込むためのオフセットを手動で指定できます。

また、​**\[Buffer size for write strategy (書き込み戦略のバッファサイズ)\]**​ 項目を使用して、ファイルに書き込むためのバッファサイズを設定できます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content"><code>CUSTOM</code>​ 書き込み戦略は、​<code>OVERWRITE</code>​ または ​<code>CREATE_NEW</code>​ モードには適していないため、​<code>CUSTOM_APPEND</code>​ モードで使用してください。この戦略は、​<code>STANDARD</code>​ 戦略では ​<code>APPEND</code>​ モードでのファイルの書き込み中にエラーが発生する場合にのみ使用します。同時実行は、SFTP ガイドラインに従わないサーバーでは維持されません。</td></tr></tbody></table>

次の例は、両方の項目の設定を示しています。

![書き込み戦略項目の書き込み戦略とバッファサイズが表示されている Write 操作の設定](/mulesoft/current/ja-jp/sftp-connector/2.4/_images/sftp-write-operation-4.png)

**設定 XML**​ エディターでは、設定は次のように記述されます。

```xml
<sftp:write  path="testFile.csv" mode="APPEND" writeStrategy="CUSTOM" bufferSizeForWriteStrategy="BUFFER_SIZE_16KB" config-ref="SFTP_Config"/>
```

## [](#既存のファイルへの書き込み)既存のファイルへの書き込み

コンテンツをファイルに書き込む場合、​**\[Write Mode (書き込みモード)\]**​ 項目を次のいずれかのモードに設定します。

- **OVERWRITE (デフォルト)**​  
    ファイルが存在する場合、ファイルを完全に上書きします。
- **APPEND**​  
    ファイルが存在する場合、コンテンツを既存のファイルの最後に追加します。
- **CREATE\_NEW**​  
    新しいファイルを作成します。ファイルがすでに存在する場合、エラーになります。

## [](#ロック)ロック

**Write**​ 操作では、​**Read**​ 操作に似たロックがサポートされます。主な違いは、​**Write**​ 操作の終了後にロックが自動的にリリースされることです。​**\[Lock (ロック)\]**​ 項目を次のいずれかのモードに設定します。

- **TRUE**
- **FALSE (デフォルト)**

## [](#関連情報)関連情報

- [SFTP Connector の例](https://docs.mulesoft.com/jp/sftp-connector/2.4/sftp-examples)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)