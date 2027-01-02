---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e489a890a10274854857e8bddd3b1de1518a229f41739fa68d417bf4b9e51690
title: FTP 送信エンドポイント設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/endpoint-ftp-send.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-ftp-send
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 364fa6acac27adf738f5e680ec1baf07b85b168c1f8c3eb90aa4c5885473f6bc
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# FTP 送信エンドポイント設定

FTP 送信エンドポイント設定により、FTP 経由で B2B メッセージを送信する場所が決まります。FTP 送信エンドポイントには次の 2 種類があります。

- Send to Partners (パートナーに送信)
    
    - パートナーに直接、またはサードパーティ接続経由で変換された B2B メッセージを送信するアウトバウンドメッセージフローの送信先エンドポイント
    - インバウンドメッセージフローの肯定応答エンドポイント
    
    FTP の \[Send to Partners (パートナーに送信)\] エンドポイントを所有できるのはホスト、パートナー、またはサードパーティ接続です。
- Target at Host (ホストの送信先)
    
    変換された B2B メッセージがバックエンドアプリケーションに送信されるインバウンドメッセージフローの送信先エンドポイント。
    
    FTP の \[Target at Host (ホストの送信先)\] エンドポイントを所有できるのはホストのみです。

**\[<ホスト>\]**​ ページまたは ​**\[Partner (パートナー)\]**​ ページで次の設定を定義して、FTP 送信エンドポイントを作成します。このエンドポイントはアウトバウンドメッセージフローを設定するときにも作成できます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Owner (オーナー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイントを所有するホスト、パートナー、またはサードパーティ接続。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用方法</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイント機能 (​<code>[Send to partners (パートナーに送信)]</code>​ または ​<code>[Target at host (ホストの送信先)]</code>​)。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロトコル</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイントでサポートされるプロトコル (​<code>FTP</code>​)。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint Name (エンドポイント名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイントを識別するために自動的に生成された名前 (手動で変更可能)。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">説明</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザーが入力した、エンドポイントの目的を説明する値。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Host (ホスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>ftp.mulesoft.com</code>​、​<code>localhost</code>​、​<code>192.168.0.1</code>​ などの FTP サーバーホスト。ホストは Mule 環境からアクセスできる必要があります。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Port (ポート)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">FTP のポート番号。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Username (ユーザー名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">FTP サーバーのユーザー名。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Password (パスワード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">FTP サーバーのパスワード。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target Path (送信先パス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アウトバウンドメッセージフローで生成された EDI ファイルへの FTP サーバー上のパス。これは、インバウンドメッセージフローで生成された変換済みの JSON および XML ファイルを保存するための FTP サーバー上のパスでもあります。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">File name pattern (ファイル名パターン)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーまたはバックエンドアプリケーションで必要とされるファイル名パターン。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [エンドポイント](https://docs.mulesoft.com/jp/partner-manager/latest/endpoints)
- [エンドポイントの作成](https://docs.mulesoft.com/jp/partner-manager/latest/create-endpoint)
- [送信エンドポイントのファイル名パターン](https://docs.mulesoft.com/jp/partner-manager/latest/file-name-pattern)