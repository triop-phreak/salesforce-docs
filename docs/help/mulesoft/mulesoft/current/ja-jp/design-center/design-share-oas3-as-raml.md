---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6cbeb3d23bbbad39ddfb60ee50c009a3024b83f67a08ab97f465a3cb6e9bf8a8
title: RAML 1.0 仕様として OAS 3.0 API 仕様を共有する
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/design-share-oas3-as-raml.md
canonical_url: https://docs.mulesoft.com/jp/design-center/design-share-oas3-as-raml
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4f2a16ee8af6448c6c273681ea0663fd0916ea4dfb53c2ee963baa454493db2a
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# RAML 1.0 仕様として OAS 3.0 API 仕様を共有する

OAS 3.0 API 仕様は、Anypoint Exchange で RAML API 仕様として共有できます。その後、他の開発者は RAML バージョンをダウンロードして、Anypoint Studio やサードパーティ IDE で使用したり、API Manager で実装したりできます。

1. OAS 3.0 API 仕様を API Designer にインポートします。
2. **\[Files (ファイル)\]**​ ペインでファイル名の横にある 3 つのドットをクリックして ​**\[Duplicate (複製)\]**​ を選択します。
3. **\[Duplicate As (形式を指定して複製)\]**​ ダイアログで、​**\[RAML\]**​ を選択します。
4. プロジェクトのルートファイルを API 仕様の RAML バージョンに設定します。
5. プロジェクトを Anypoint Exchange にパブリッシュします。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>OAS 2 で OAS 3.0 仕様を共有する場合、API Designer から OAS 3.0 仕様をそのままダウンロードし、APIMatic トランスフォーマーなどのツールを使用して OAS 2.0 に変換します。</p>
</div>
</td>
</tr>
</tbody></table>