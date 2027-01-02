---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 094debdd19614dc4fb024fd7e6999835fe4cb46cda58a941e070271a8d7413f9
title: MuleSoft Vectors Connector 1.0
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mulesoft-vectors-connector/1.0/index.md
canonical_url: https://docs.mulesoft.com/jp/mulesoft-vectors-connector/1.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9eaaea5e98351a616dc9784525724fb9d76dd07f7d7342a092ac6420fafc722c
description: MuleSoft Documentation Site
products:
  - MuleSoft Vectors Connector
release: "1.0"
latest: true
---
# MuleSoft Vectors Connector 1.0

MuleSoft Vectors 用 Anypoint Connector (MuleSoft Vectors Connector) では、多数の外部ベクトルストアおよびデータベースにアクセスできます。MuleSoft Vectors Connector は、別のコネクタ (MuleSoft Inference Connector、Einstein AI Connector など) と一緒に使用でき、ベクトルストアへのシームレスなアクセスを提供して、よりスマートな検索や Retrieval Augmented Generation (RAG) のユースケースを実装できます。

互換性と解決された問題に関する情報は、「MuleSoft Vectors Connector リリースノート」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Code Builder または Anypoint Studio を使用して Mule アプリケーションを作成する方法

アプリケーションを作成する前に、以下が必要です。

- Java 17 (コンパイルとランタイムで必要)
- Apache Maven
- MuleSoft Vectors Connector の対象リソースにアクセスするためのログイン情報
- Anypoint Platform
- Anypoint Code Builder または Anypoint Studio の最新バージョン

## [](#主な機能)主な機能

MuleSoft Vectors Connector では、次のことを実現できます。

- AI を活用したアプリケーション開発の加速
- ベクトルデータベースインテグレーションの簡素化
- 複雑なベクトルインフラストラクチャを管理することなくセマンティック検索と RAG 環境の容易な構築

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">データはメモリ内で処理されるため、並列処理 (1 回で複数のフローを実行するなど) を行う場合、メモリ不足の問題が発生する可能性があります。たとえば、1 MB のファイルを 3 つのフローで処理する場合。約 3 MB のファイルがメモリ内に読み込まれます。これは、Apache Tika ライブラリと LangChain4j ライブラリの性質によるものです。</td></tr></tbody></table>

## [](#サポートされているベクトルストア)サポートされているベクトルストア

MuleSoft Vectors Connector では次のベクトルストアがサポートされています。

- Azure AI Search (ベータ)
- Chroma (ベータ)
- Milvus (ベータ)
- OpenSearch (ベータ)
- PGVector (ベータ)
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">PGVector は FIPS 準拠ではありません。</td></tr></tbody></table>
- Pinecone (ベータ)
- Qdrant (ベータ)
- MongoDB Atlas (ベータ)
- Ephemeral File (ベータ)

### [](#サポートされている操作-ベクトルストア別)サポートされている操作 (ベクトルストア別)

次の表に、すべてのベクトルストアでの操作のサポート状況を示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ベクトルストア</th>
<th class="tableblock halign-left valign-top">メタデータの保存</th>
<th class="tableblock halign-left valign-top">メタデータによる絞り込み</th>
<th class="tableblock halign-left valign-top">エンベディングの削除</th>
<th class="tableblock halign-left valign-top">すべてのエンベディングのリスト</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Azure AI Search</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Chroma</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Milvus</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>OpenSearch</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>PGVector</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Pinecone</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Qdrant</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>MongoDB Atlas</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Ephemeral File</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
</tbody>
</table>

## [](#サポートされているモデルプロバイダー)サポートされているモデルプロバイダー

MuleSoft Vectors Connector では、エンベディングを生成する次のモデルプロバイダーがサポートされています。

- Azure OpenAI
- Azure Vision AI (ベータ)
- Einstein
- Hugging Face (ベータ)
- Mistral AI (ベータ)
- Nomic (ベータ)
- Ollama (ベータ)
- OpenAI

### [](#サポートされているエンベディング種別-モデルプロバイダー別)サポートされているエンベディング種別 (モデルプロバイダー別)

次の表に、すべてのモデルプロバイダーでのエンベディング種別のサポート状況を示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">モデルプロバイダー</th>
<th class="tableblock halign-left valign-top">テキストエンベディング</th>
<th class="tableblock halign-left valign-top">画像エンベディング</th>
<th class="tableblock halign-left valign-top">動画エンベディング</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Azure OpenAI</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Azure Vision AI</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Einstein</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Hugging Face</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mistral AI</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Nomic</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Ollama</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>OpenAI</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">急速に進化する AI 環境に対応するため、特定のベクトルストアと LLM はベータとしてマークされています。これらは初期フェーズのインテグレーションであり、安定性、需要、プロバイダーの更新に基づいて変わる可能性があります。これらを調べることはできますが、サポートは制限され、変更される可能性があることを認識しておく必要があります。</td></tr></tbody></table>

## [](#サポートされているストレージオプション)サポートされているストレージオプション

- **Local (ローカル)**​: アプリケーションのローカルストレージからデータを読み込みます
- [**Azure Blob Storage**](https://docs.mulesoft.com/jp/azure-data-lake-storage-connector/latest/)​: Azure Blob Storage コンテナからデータを読み込みます
- [**Amazon S3**](https://docs.mulesoft.com/amazon-s3-connector/latest/)​: Amazon S3 バケットからデータを読み込みます

## [](#次のステップ)次のステップ

前提条件を満たしたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/mulesoft-vectors-connector/1.0/mulesoft-vectors-connector-studio)​ または ​[Anypoint Code Builder](https://docs.mulesoft.com/jp/mulesoft-vectors-connector/1.0/mulesoft-vectors-connector-config-acb)​ でアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Using Anypoint Code Builder to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-acb)
- [Studio を使用したコネクタの設定](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)
- [MuleSoft Vectors - 追加設定情報](https://docs.mulesoft.com/jp/mulesoft-vectors-connector/1.0/mulesoft-vectors-additional-config)
- [MuleSoft Vectors Connector リファレンス](https://docs.mulesoft.com/jp/mulesoft-vectors-connector/1.0/mulesoft-vectors-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)