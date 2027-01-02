---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ed8c0684a818367fed7c5935d9deca3818ea2bfae559dfd8e23a46b1acd3344e
title: ペイロード形式とログ記録
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/about-logging-of-payload-formats.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/about-logging-of-payload-formats
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 02a88c969c62013ce753a77c845dcd7f810e62bf5af5c2bb95427752502839fc
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# ペイロード形式とログ記録

 [![logo server active](https://docs.mulesoft.com/mulesoft/current/ja-jp/_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition](deployment-strategies#anypoint-platform-private-cloud-edition)

メッセージペイロードデータを外部分析ソフトウェアに送信するには、Runtime Manager エージェントはまずデータをシリアル化してテキストに変換する必要があります。

一部のペイロード形式はプレーンテキストに変換できないため、Runtime Manager エージェントは機能すると考えられる形式のみを変換します。 変換できないペイロード形式の場合、エージェントはペイロードメッセージコンテンツではなく、ペイロードクラス種別の完全修飾名のみを渡します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Runtime Manager エージェントバージョン 1.6.2 以前では、すべてのペイロード形式を変換しようとするため、一部の形式でエラーが発生します。</td></tr></tbody></table>

## [](#デフォルトの変換動作)デフォルトの変換動作

次の表はペイロード形式を示しており、Runtime Manager エージェントが文字列型に変換してペイロードメッセージを渡すかどうかを示しています。 **「文字列への変換」**​列が「FALSE」の場合、Runtime Manager エージェントはペイロードクラス種別のみを渡します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 15.7894%;">
<col style="width: 36.8421%;">
<col style="width: 26.3157%;">
<col style="width: 21.0528%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">拡張子</th>
<th class="tableblock halign-left valign-top">ドキュメントの種類</th>
<th class="tableblock halign-left valign-top">MIME タイプ</th>
<th class="tableblock halign-left valign-top">文字列への変換</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.epub</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">電子出版物 (EPUB)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/epub+zip</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.jar</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Java アーカイブ (JAR)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/java-archive</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.js</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">JavaScript (ECMAScript)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/javascript</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.json</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">JSON 形式</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/json</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.doc</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Word</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/msword</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.arc</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アーカイブドキュメント (複数のファイルが埋め込まれている)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/octet-stream</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.bin</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">任意の種類のバイナリデータ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/octet-stream</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.ogx</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">OGG</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/ogg</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.pdf</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Adobe ポータブルドキュメント形式 (PDF)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/pdf</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.rtf</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リッチテキスト形式 (RTF)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/rtf</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.azw</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon Kindle eBook 形式</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/vnd.amazon.ebook</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.mpkg</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apple インストーラーパッケージ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/vnd.apple.installer+xml</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.xul</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">XUL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/vnd.mozilla.xul+xml</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.xls</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Excel</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/vnd.ms-excel</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.ppt</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft PowerPoint</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/vnd.ms-powerpoint</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.odp</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenDocument プレゼンテーションドキュメント</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/vnd.oasis.opendocument.presentation</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.ods</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenDocument スプレッドシートドキュメント</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/vnd.oasis.opendocument.spreadsheet</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.odt</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenDocument テキストドキュメント</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/vnd.oasis.opendocument.text</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.vsd</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Visio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/vnd.visio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.7z</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7-zip アーカイブ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/x-7z-compressed</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.abw</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AbiWord ドキュメント</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/x-abiword</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.bz</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">BZip アーカイブ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/x-bzip</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.bz2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">BZip2 アーカイブ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/x-bzip2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.csh</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C シェルスクリプト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/x-csh</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.rar</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RAR アーカイブ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/x-rar-compressed</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.sh</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Bourne シェルスクリプト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/x-sh</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.swf</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Small web format (SWF) または Adobe Flash ドキュメント</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/x-shockwave-flash</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.tar</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">テープアーカイブ (TAR)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/x-tar</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.xhtml</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">XHTML</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/xhtml+xml</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.xml</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">XML</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/xml</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.zip</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ZIP アーカイブ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">application/zip</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.aac</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AAC オーディオファイル</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">audio/aac</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.mid .midi</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">電子楽器デジタルインターフェース (MIDI)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">audio/midi</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.oga</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">OGG オーディオ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">audio/ogg</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.weba</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">WEBM オーディオ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">audio/webm</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.wav</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Waveform オーディオ形式</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">audio/x-wav</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.ttf</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TrueType フォント</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">font/ttf</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.woff</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Web オープンフォント形式 (WOFF)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">font/woff</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.woff2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Web オープンフォント形式 (WOFF)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">font/woff2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.gif</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">グラフィックスインターチェンジ形式 (GIF)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">image/gif</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.jpeg .jpg</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">JPEG 画像</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">image/jpeg</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.svg</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">スケーラブルベクターグラフィックス (SVG)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">image/svg+xml</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.tif</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">.tiff	タグ付き画像ファイル形式 (TIFF)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">image/tiff</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.webp</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">WEBP 画像</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">image/webp</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.ico</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アイコン形式</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">image/x-icon</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.ics</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">iCalendar 形式</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">text/calendar</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.css</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カスケードスタイルシート (CSS)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">text/css</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.csv</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カンマ区切り値 (CSV)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">text/csv</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.htm</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">.html	ハイパーテキストマークアップ言語 (HTML)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">text/html</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.txt</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">プレーンテキスト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">text/plain</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.3gp</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3GPP オーディオ/ビデオコンテナ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">video/3gpp audio/3gpp (ビデオが含まれていない場合)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.3g2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3GPP2 オーディオ/ビデオコンテナ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">video/3gpp2 audio/3gpp2 (ビデオが含まれていない場合)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.mpeg</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MPEG ビデオ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">video/mpeg</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.ogv</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">OGG ビデオ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">video/ogg</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.webm</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">WEBM ビデオ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">video/webm</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">.avi</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AVI: オーディオビデオインターリーブ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">video/x-msvideo</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Multipart</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">multipart/mixed、multipart/alternative、multipart/digest、multipart/parallel</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>

## [](#変換動作のカスタマイズ)変換動作のカスタマイズ

`conf/mule-agent.yml`​ ファイルにプロパティを追加すれば、デフォルトの動作を上書きして、すべてのペイロード形式を転送するか、どのペイロード形式も転送しないようにエージェントを設定できます。

たとえば、組織が特定の型のデータを共有することの安全性について懸念を抱いている場合、一部の形式を外部ログから除外する必要がある場合もあります。

### [](#ペイロードを除外する)ペイロードを除外する

特定のアプリケーションのすべてのペイロードを除外するには、次のようにします。

```yaml
    mule.agent.tracking.service:
        globalTrackingLevel: DEBUG
        enabled: true
        trackedApplications:
            - appName: someApp
              trackingLevel: DEBUG
              payloadExcluded: true
```

すべてのアプリケーションのすべてのペイロードを除外するには、次のようにします。

```yaml
    mule.agent.tracking.service:
        globalTrackingLevel: DEBUG
        enabled: true
        globalPayloadExclusion: true
```

### [](#ペイロードを含める)ペイロードを含める

Runtime Manager エージェントが変換できないと考えるペイロード形式を変換して転送する必要がある場合もあります。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">すべてのペイロード形式の変換を強制的に実行した場合、送信されるペイロードはペイロードメッセージコンテンツではなく、ペイロードクラス種別になる場合もあります。</td></tr></tbody></table>

特定のアプリケーションのすべてのペイロードを含めるには、次のようにします。

```yaml
    mule.agent.tracking.service:
        globalTrackingLevel: DEBUG
        enabled: true
        trackedApplications:
            - appName: someApp
              trackingLevel: DEBUG
              forcePayloadInclusion: true
```

すべてのアプリケーションのすべてのペイロードを含めるには、次のようにします。

```yaml
    mule.agent.tracking.service:
        globalTrackingLevel: DEBUG
        enabled: true
        forceGlobalPayloadInclusion: true
```

## [](#関連情報)関連情報

- [外部分析ツールへのデータのエクスポート](https://docs.mulesoft.com/jp/runtime-manager/sending-data-from-arm-to-external-analytics-software)
- [Runtime Manager API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/arm-rest-services)