---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: aa3cace344284af14fa18ef4f69f384665d98b6071741c1e34fc034bab4ec1c2
title: FTP 受信エンドポイント設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/endpoint-ftp-receive.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-ftp-receive
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dccbfe0d80b30c8901936efd5dd472004042531b5a415e5e51d1737707722eab
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# FTP 受信エンドポイント設定

FTP 受信エンドポイント設定により、FTP 経由で送信される B2B メッセージを受信する場所が決まります。FTP エンドポイントには次の 2 種類があります。

- Receive from Partners (パートナーから受信)
    
    パートナーから直接、またはサードパーティ接続経由で B2B メッセージを受信するインバウンドメッセージフローの送信元エンドポイント。
    
    FTP の \[Receive from Partners (パートナーから受信)\] エンドポイントを所有できるのはホスト、パートナー、またはサードパーティ接続です。
- Source at Host (ホストの送信元)
    
    バックエンドアプリケーションからメッセージを受信するアウトバウンドメッセージフローの送信元エンドポイント。
    
    FTP の \[Source at Host (ホストの送信元)\] エンドポイントを所有できるのはホストのみです。

**\[<ホスト>\]**​ ページまたは ​**\[Partner (パートナー)\]**​ ページで次の設定を定義して、FTP 受信エンドポイントを作成します。このエンドポイントはアウトバウンドメッセージフローを設定するときにも作成できます。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイント機能 (​<code>[Receive from partners (パートナーから受信)]</code>​ または ​<code>[Source at host (ホストの送信元)]</code>​)。</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">FTP サーバーのポート番号。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Character encoding override (文字エンコードの上書き)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">UTF-8 でエンコードされていないドキュメントをインバウンドエンドポイントで受信できるようにします。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Username (ユーザー名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">FTP サーバーに接続するためのユーザー名。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x (サーバーが認証される場合)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Password (パスワード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">FTP サーバーのパスワード。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x (サーバーが認証される場合)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Source path (送信元パス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーまたはサードパーティ接続がインバウンドファイルを送信する FTP サーバー上のパス。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Skip Delete (削除をスキップ)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>有効にした場合、Partner Manager はソースファイルを読み取って処理した後に保持します。</p>
</div>
<div class="admonitionblock note">
<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
この設定は、最初の読み取り後に明示的なファイル削除を許可しない SFTP/FTP ホストに接続する場合にのみ使用します。この設定を別の SFTP/FTP ホストで使用すると、ファイル処理が重複する可能性があります。
</td>
</tr>
</tbody></table>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Polling Frequency (ポーリング頻度)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サーバーが新しいファイルの送信元パスを確認する頻度。デフォルト値は ​<code>1 minute</code>​ です。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Supported Format Type (サポートされる形式種別)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーまたはサードパーティ接続によって所有される FTP エンドポイントのみに適用されます。
エンドポイントで EDI メッセージ (EDIFACT、X12) または非 EDI メッセージ (JSON、XML) のどちらがサポートされるかを示します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Size check wait time (サイズ確認待機時間)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ファイルを処理する準備ができているかどうかを確認するためのサイズ確認間の待機時間 (秒)。デフォルトの ​<code>1 second</code>​ に設定すると、ファイルの書き込みが完了してからファイルを処理します。
 <br>
 <br>
Mule ではこの項目で指定されている時間だけ待機してから 2 回目のサイズ確認を実行します。この両方の確認で同じ値が返された場合、ファイルの処理準備はできています。
 <br>
 <br>
この機能を無効にするには、負の値を指定するか、または値を指定しないでおきます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Associated message type (関連付けられたメッセージ種別)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">(形式種別が非 EDI の場合に適用) エンドポイントに関連付けるメッセージ種別。メッセージ種別を選択した場合、Partner Manager では、ファイル名ではなく選択されたメッセージ種別に基づいて、エンドポイントを介して受信したファイルをルーティングします。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Associated reference identifier (関連付けられたリファレンス識別子)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">(形式種別が非 EDI の場合にパートナーおよびサードパーティエンドポイントに適用) パートナー ID やサードパーティ ID などのパートナー情報。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">File name pattern (ファイル名パターン)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーで必要とされるファイル名パターン。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Archival Path (アーカイブパス)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>送信元パスから取得されたファイルのコピーを保存する FTP サーバーパス。</p>
</div>
<div class="admonitionblock note">
<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
ランタイムアプリケーションでは、アーカイブファイルの作成を 3 回まで試行します。権限または接続のエラーにより Partner Manager がファイルを削除できない場合、Partner Manager はランタイムアプリケーション内で問題を記録し、アーカイブステップをスキップして、メッセージ処理が重複しないようにします。
</td>
</tr>
</tbody></table>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [エンドポイント](https://docs.mulesoft.com/jp/partner-manager/latest/endpoints)
- [エンドポイントの作成](https://docs.mulesoft.com/jp/partner-manager/latest/create-endpoint)