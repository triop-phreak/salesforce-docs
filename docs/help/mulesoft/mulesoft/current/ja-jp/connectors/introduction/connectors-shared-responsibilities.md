---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 64a30aaabae0ecd0fc8e82b3e0264b4de026ef1effcf5d386ed7c64417eb278d
title: Anypoint Connector の共有責任
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/connectors/introduction/connectors-shared-responsibilities.md
canonical_url: https://docs.mulesoft.com/jp/connectors/introduction/connectors-shared-responsibilities
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0229614c3e723b375e9aa9fe98f97be207a380e28fde4f1471bef9df80fddbf4
description: MuleSoft Documentation Site
products:
  - Connectors
latest: true
---
# Anypoint Connector の共有責任

Anypoint Connector が正常に動作するかどうかは、MuleSoft とお客様の共有責任となります。お客様が責任を負う領域と MuleSoft が責任を負う領域を理解することが重要です。

このページは、さまざまな責任をよりよく理解するために役立つ概要として作成されました。ただし、すべてのサポート義務は MuleSoft と締結した契約の対象となるため、このページは便宜上提供されています。

## [](#anypoint-connector-のカテゴリ)Anypoint Connector のカテゴリ

Anypoint Connector は次のカテゴリに分類されます。

- **Premium**​  
    これらのコネクタは、Anypoint Platform サブスクリプションのアドオンとして購入する必要があり、ライセンスユーザーのみが使用できます。
- **Select**​  
    これらのコネクタは、有料の MuleSoft サブスクリプションに含まれています。
    
    Select Connector と Premium Connector は、さらに次のように分類されます。
    
    - **MuleSoft または Salesforce アプリケーションへの接続を可能にするコネクタまたはモジュール**​  
        たとえば、Salesforce Marketing Cloud Connector や Anypoint MQ Connector などです。
    - **クロスプラットフォームプロトコルまたはオープン API の使用を可能にするコネクタ**​  
        たとえば、Oracle の JDBC プロトコルに基づく Database Connector などです。
    - **サードパーティまたはパートナー API への接続を可能にするコネクタ**​  
        たとえば、Azure Key Vault Connector や Stripe Connector などです。
- **MuleSoft 認定**​  
    MuleSoft のパートナーによって開発され、その後 MuleSoft によってレビューおよび認定されたコネクタ (ESRI Connector など)。これらのコネクタについては、MuleSoft が初期サポートコールを受けて、解決のために問題を切り分けます。MuleSoft は、MuleSoft 認定コネクタのその他のサポートの一切の義務を放棄します。MuleSoft 認定コネクタのその他のサポートについては、コネクタを作成した MuleSoft パートナーにお問い合わせください。
- **Community**​  
    MuleSoft 開発者コミュニティによって開発されたコネクタ。たとえば、Slack Connector - Mule 3 など。

## [](#共有責任)共有責任

次の表は、Anypoint Connector に関してお客様と MuleSoft が共有する責任を明確にしています。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">コネクタの種別</th>
<th class="tableblock halign-left valign-top">MuleSoft の責任</th>
<th class="tableblock halign-left valign-top">お客様の責任</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Premium または Select: MuleSoft または Salesforce アプリケーションへの接続を可能にするコネクタまたはモジュール。<br></p>
</div>
<div class="paragraph">
<p>例:<br></p>
</div>
<div class="ulist">
<ul>
<li>
<p>Salesforce Marketing Cloud Connector</p>
</li>
<li>
<p>Anypoint MQ Connector</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コネクタのソースコードとコネクタが提供する機能をサポートします。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>コネクタのバージョンと Mule Runtime Engine (Mule) のバージョンが MuleSoft によってリリースされた最新バージョンであることを確認します。</p>
</li>
<li>
<p>リソースにアクセスするためのロールと権限を付与します。</p>
</li>
<li>
<p>共有ライブラリ、プラグイン連動関係、設定ファイル、テンプレート、スクリプト、プロキシ、ネットワーク設定を確認します。</p>
</li>
<li>
<p>サードパーティのドライバーの制限、負荷分散、並列処理、認証プロトコルを確認します。</p>
</li>
<li>
<p>宛先サーバーとパートナーアプリケーションのパフォーマンスの問題を確認します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Premium Connector または Select Connector: クロスプラットフォームプロトコルまたはオープン API の使用を可能にするコネクタ。<br></p>
</div>
<div class="paragraph">
<p>例:<br></p>
</div>
<div class="ulist">
<ul>
<li>
<p>Database Connector</p>
</li>
<li>
<p>JMS Connector</p>
</li>
<li>
<p>SFTP Connector</p>
</li>
<li>
<p>X12 Connector</p>
</li>
<li>
<p>EDIFACT Connector</p>
</li>
<li>
<p>TRADACOMS EDI Connector</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>コネクタのソースコード、そのパッケージ化されたライブラリ、およびコネクタが提供する機能をサポートします。<br></p>
</li>
<li>
<p>MuleSoft は特定の業界標準のメッセージ仕様をこれらのコネクタに組み込んでいますが、パートナーシステムやドメイン技術設定については責任を負いません。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>コネクタのバージョンと Mule Runtime Engine (Mule) のバージョンが MuleSoft によってリリースされた最新バージョンであることを確認します。</p>
</li>
<li>
<p>リソースにアクセスするためのロールと権限を付与します。</p>
</li>
<li>
<p>共有ライブラリ、プラグイン連動関係、設定ファイル、テンプレート、スクリプト、プロキシ、ネットワーク設定を確認します。</p>
</li>
<li>
<p>サードパーティのドライバーの制限、負荷分散、並列処理、認証プロトコルを確認します。</p>
</li>
<li>
<p>宛先サーバーとパートナーアプリケーションのパフォーマンスの問題を確認します。</p>
</li>
<li>
<p>パートナーにシステムまたはドメイン設定、およびデータベースや JMS ブローカー管理などの技術を確認します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Premium Connector または Select Connector: サードパーティまたはパートナー API への接続を可能にするコネクタ。<br></p>
</div>
<div class="paragraph">
<p>例:<br></p>
</div>
<div class="ulist">
<ul>
<li>
<p>Stripe Connector</p>
</li>
<li>
<p>Azure Key Vault Connector</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>コネクタのソースコード、コネクタのパッケージ化されたライブラリ、およびコネクタが提供する機能をサポートします。</p>
</li>
<li>
<p>MuleSoft は、特定のサードパーティ SDK ライブラリについては責任を負いません。  MuleSoft はパートナーが提供する API を使用しますが、これらのサードパーティプロバイダーの設定については責任を負わず、コネクタがバックグラウンドで使用するドライバーや API に関連する問題についてはサポートを提供しません。基盤となるサードパーティ設定や問題については、サードパーティプロバイダーに直接お問い合わせください。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>コネクタのバージョンと Mule のバージョンが MuleSoft によってリリースされた最新バージョンであることを確認します。</p>
</li>
<li>
<p>選択したドライバーを実装して、サードパーティの SDK ライブラリを設定します。</p>
</li>
<li>
<p>設定情報については、サードパーティの API 仕様ドキュメントを参照してください。</p>
</li>
<li>
<p>リソースにアクセスするためのロールと権限を付与します。</p>
</li>
<li>
<p>共有ライブラリ、プラグイン連動関係、設定ファイル、テンプレート、スクリプト、プロキシ、ネットワーク設定を確認します。</p>
</li>
<li>
<p>サードパーティのドライバーの制限、負荷分散、並列処理、認証プロトコルを確認します。</p>
</li>
<li>
<p>宛先サーバーとパートナーアプリケーションのパフォーマンスの問題を確認します。</p>
</li>
<li>
<p>セキュリティの更新を提供するサードパーティまたはパートナーに確認し、基盤となるエンドポイントに変更を適用します。サードパーティとパートナーがサードパーティ API とドライバーの使用、および SDK ライブラリの設定を支援できます。</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [バージョン設定ポリシーとサポートポリシー](https://www.mulesoft.com/legal/versioning-back-support-policy#anypoint-connectors)