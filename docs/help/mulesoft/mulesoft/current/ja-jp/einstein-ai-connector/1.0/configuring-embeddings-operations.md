---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8fde5130fcfcd87885db55a35b9552273ae5114485ca96bd6e380c464af6c8e0
title: Einstein AI Connector 1.0 のエンベディング操作の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/einstein-ai-connector/1.0/configuring-embeddings-operations.md
canonical_url: https://docs.mulesoft.com/jp/einstein-ai-connector/1.0/configuring-embeddings-operations
source_site: docs.mulesoft.com
content_type: documentation
content_hash: eedd209fe1e84257f26b0cd5e530bf552b174aa4e0be5d5b6a99546d4493f383
description: MuleSoft Documentation Site
products:
  - Einstein AI Connector
release: "1.0"
latest: false
---
# Einstein AI Connector 1.0 のエンベディング操作の設定

## [](#adhoc-file-query)Adhoc File Query 操作の設定

**Embedding Adhoc File Query**​ 操作では、ドキュメントを取得してそのクエリと共にベクトルデータベースに取り込みます。

この操作の出力には、クエリに対する最も可能性が高い回答であるドキュメントの完全なコンテンツを含む一連のスコアが含まれます。可能性スコアを作成する前にコンテンツの数値表現を識別するためにベクトルデータベースが使用されます。

Unresolved include directive in modules/ROOT/pages/configuring-embeddings-operations.adoc - include::connectors::partial$t-configure-operations.adoc\[\] \* **Prompt (プロンプト)**​

\+ LLM に送信するプロンプトのプレーンテキスト Unresolved include directive in modules/ROOT/pages/configuring-embeddings-operations.adoc - include::connectors::partial$agentforce-connector-config.adoc\[\]

## [](#generate-from-file)Generate From File 操作の設定

**Embedding generate from file**​ 操作では、ドキュメントを取得してベクトルデータベースに取り込みます。この操作の出力はコンテンツの数値表現です。

Unresolved include directive in modules/ROOT/pages/configuring-embeddings-operations.adoc - include::connectors::partial$t-configure-operations.adoc\[\] Unresolved include directive in modules/ROOT/pages/configuring-embeddings-operations.adoc - include::connectors::partial$agentforce-connector-config.adoc\[\]

### [](#データの解析方法)データの解析方法

ファイルからのデータは、生成されたエンベディングの形式をわずかに変更する方法で解析されます (コンテンツ自体は変更されません)。

- ファイルコンテンツの先頭と末尾からスペースが削除されます。次に例を示します。
    
    解析前:
    
    ```txt
    "
    
    Para 1
    Para 2
    
    
    
    "
    ```
    
    解析後:
    
    ```txt
    "Para 1
    Para 2"
    ```
- 段落間の余分な行が削除されます。次に例を示します。
    
    解析前:
    
    ```txt
    "
    Para 1
    
    
    Para2
    "
    ```
    
    解析後:
    
    ```txt
    "Para 1
    Para 2"
    ```
- コネクタでは、生成されたエンベディングからノーブレークスペース (<0xa0>) などの文字を削除する絞り込みロジックが提供されます。このような文字を削除して、より正確なエンベディングを促進します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">文字</th>
<th class="tableblock halign-left valign-top">16 進数コード</th>
<th class="tableblock halign-left valign-top">10 進数コード</th>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">\u0000</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x00</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Null (NULL)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">C のような言語で文字列の末尾をマークします</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">\u0001</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x01</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ヘッディング開始 (SOH)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">データストリームの見出しの先頭をマークするために使用します</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">\u0007</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x07</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ベル (BEL)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ビープ音やアラート音をトリガーします</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">\u0008</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x08</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">バックスペース (BS)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カーソルの位置を逆方向に 1 つ移動します</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">\u0009</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x09</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">水平タブ (TAB)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">タブスペースを挿入します</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">\u000A</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0A</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">改行 (LF)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">新しい行に移動します (Unix の改行 (newline))</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">\u000D</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x0D</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">13</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">キャリッジリターン (CR)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">新しい行の先頭に戻ります</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">\u001B</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x1B</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">27</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エスケープ (ESC)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">制御のエスケープシーケンスを導入するために使用します</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">\u001F</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0x1F</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">31</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユニット分離 (US)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">情報の単位を分離します</p></td>
</tr>
</tbody>
</table>

## [](#generate-from-text)Generate From Text 操作の設定

**Embedding generate from text**​ 操作では、テキストを取得してベクトルデータベースに取り込みます。この操作の出力はコンテンツの数値表現です。

Unresolved include directive in modules/ROOT/pages/configuring-embeddings-operations.adoc - include::connectors::partial$t-configure-operations.adoc\[\] \* **Text (テキスト)**

\+ ベクトルデータベースに取り込むテキスト . **\[Additional Properties (追加プロパティ)\]**​ で、次の項目を選択します。 \* **Model Name (モデル名)**

\+ LLM とやり取りする API モデルの名前

## [](#関連情報)関連情報

- [Using Anypoint Code Builder to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-acb)
- [Studio を使用したコネクタの設定](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)
- [Einstein AI Connector の概要](https://docs.mulesoft.com/jp/einstein-ai-connector/1.0/)
- [Einstein AI Connector リファレンス](https://docs.mulesoft.com/jp/einstein-ai-connector/1.0/einstein-ai-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)