---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1e7a47e476227c86b65a7fa0223579d5aee6c237de0b265d971701e3e40da9df
title: Runtime Fabric デプロイメントの設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/rtf-deployment-settings.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/rtf-deployment-settings
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 610d15659ed56e200a65a34d8eba13a9f27c89ed7c7652dcfc38018d126422a7
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# Runtime Fabric デプロイメントの設定

Partner Manager ランタイムアプリケーションは、環境で設定された ​[Anypoint Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/)​ インスタンスにデプロイできます。

## [](#runtime-fabric-へのデプロイの前提条件)Runtime Fabric へのデプロイの前提条件

Partner Manager を Runtime Fabric にデプロイする前に、以下を行う必要があります。

- Runtime Fabric を使用するために必要な権限が付与されていることを確認します。
- Partner Manager サービスをデプロイする Runtime Fabric インスタンスを作成して設定します。​[「Runtime Fabric のセットアップ」](https://docs.mulesoft.com/runtime-fabric/latest/setting-up-runtime-fabric)​を参照してください。
    
    - RTF インスタンスがすでにある場合、その RTF インスタンスを使用して Partner Manager ランタイムアプリケーションをデプロイできます。
- [「永続性ゲートウェイ」](https://docs.mulesoft.com/runtime-fabric/latest/persistence-gateway)​の説明に従って、Runtime Fabric で永続性ゲートウェイを設定します。
    
    Partner Manager は、永続性ゲートウェイ経由で永続的なオブジェクトストアを使用して、Partner Manager ランタイムアプリケーションがアクセスする EDI 制御番号やメッセージルーティング情報などのトランザクション処理情報を保存します。
- Partner Manager Runtime Fabric デプロイメントの設定中に、ActiveMQ (JMS) メッセージブローカーと接続をセットアップします。
    
    Partner Manager は、B2B トランザクションを処理する場合に、ActiveMQ を使用して、異なるフェーズ間でペイロードを確実に送信します。メッセージフローをデプロイすると、Partner Manager デプロイメントサービスは、必要なメッセージキューを ActiveMQ インスタンスに自動的に作成します。

## [](#runtime-fabric-へのデプロイを設定する)Runtime Fabric へのデプロイを設定する

Partner Manager を Runtime Fabric にデプロイするための設定を行うには、Partner Manager をデプロイするビジネスユニットと環境にアクセスして、次の手順を実行します。

1. アクセス管理の ​**\[Configure a Partner Manager environment (Partner Manager 環境を設定)\]**​ ウィンドウで、次の一般設定を入力します。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">設定</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Deployment Target Type (デプロイメントの対象種別)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager デプロイメントの対象種別。​<strong>[Runtime Fabric]</strong>​ を選択します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 1.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">デプロイの対象として使用する Runtime Fabric インスタンスの名前。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Version (ランタイムバージョン)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric インスタンスを実行する Mule Runtime Engine のバージョン。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Min Mule Version override (最小 Mule バージョン上書き)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ランタイムアプリケーションのデプロイに必要な Mule Runtime の最小バージョン。</p>
<p class="tableblock">最小 Mule バージョンを設定すると、Partner Manager でデプロイされた Mule Runtime アプリケーションに​<a href="https://docs.mulesoft.com/mule-runtime/latest/feature-flagging#configure-feature-flags-for-a-mule-application" class="xref page">機能フラグ</a>​のメカニズムを適用できます。</p>
<p class="tableblock">&lt;DOCTYPE&gt; タグを使用して cXML メッセージを処理する場合、​<code>minMuleVersion</code>​ を 4.5.0 以上に設定する必要があります。以前のバージョンから移行している場合は、​<code>minMuleVersion</code>​ を変更する前に既存のワークフローでエンドツーエンドの回帰テストを実行する必要があります。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div>
<div class="admonitionblock note">
<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<code>[None (なし)]</code>​ を選択した場合、Partner Manager では、デフォルトで ​<code>4.3.0</code>​ が最小 Mule バージョンとして使用されます。
</td>
</tr>
</tbody></table>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint MQ Region (Anypoint MQ リージョン)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint MQ をデプロイするリージョン。
 <br>
 <br>
Partner Manager が Runtime Fabric にデプロイされているときにユーザーがトランスミッションを再生すると、Partner Manager は関連付けられているトランスミッション ID を Anypoint MQ キューに送信します。Runtime Fabric インスタンスで実行されているドキュメント処理サービスアプリケーションは、Anypoint MQ からトランスミッション ID を読み取って、ランタイムアプリケーションで送信の再処理を開始します。Anypoint MQ 経由ではトランザクションペイロードは処理されません。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">米国東部 (北バージニア)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce deploying replicas across nodes (ノード間でレプリカのデプロイを適用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">異なるノード間で Partner Manager アプリケーションインスタンスのデプロイを適用するかどうか。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">選択</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Use persistent object store (永続的なオブジェクトストアを使用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager アプリケーションインスタンスが永続的なオブジェクトストアを使用する必要があるかどうか。この値は常に選択され、変更することはできません。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">選択</p></td>
</tr>
</tbody>
</table>
2. **\[Applications (アプリケーション)\]**​ を選択し、次のアプリケーション設定を入力します。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">設定</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーション名プレフィックス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager のアプリケーション名に付けられるプレフィックス。最大長は 5 文字です。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Each B2B endpoint (各 B2B エンドポイント)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">各 Partner Manager エンドポイントの予約済みの CPU スペース、CPU スペースの上限、メモリ容量。Partner Manager は、エンドポイントプロトコルと方向 (受信または送信) の組み合わせごとに、汎用の Mule アプリケーションをランタイムにデプロイします。サイズ変更に関するサポートが必要な場合は、MuleSoft アカウントチームまでお問い合わせください。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><strong>予約された CPU</strong>​: 0.08 vCPU</p>
</li>
<li>
<p><strong>CPU 制限</strong>​: 0.5 vCPU</p>
</li>
<li>
<p><strong>メモリ</strong>​: 0.9 GB</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2B API Replication Service (B2B API 複製サービス)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Partner Manager B2B API 複製サービスの予約された CPU スペース、CPU スペース制限、メモリ容量。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><strong>予約された CPU</strong>​: 0.1 vCPU</p>
</li>
<li>
<p><strong>CPU 制限</strong>​: 0.5 vCPU</p>
</li>
<li>
<p><strong>メモリ</strong>​: 1 GB</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2B Document Processing Service (B2B ドキュメント処理サービス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager B2B ドキュメント処理サービスの予約された CPU スペース、CPU スペース制限、メモリ容量。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><strong>予約された CPU</strong>​: 0.1 vCPU</p>
</li>
<li>
<p><strong>CPU 制限</strong>​: 0.5 vCPU</p>
</li>
<li>
<p><strong>メモリ</strong>​: 1.2 GB</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>
3. **\[Save (保存)\]**​ をクリックします。
4. **\[JMS Connection (JMS 接続)\]**​ を選択して、JMS 接続の設定を入力します。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">設定</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JMS Broker URL (JMS ブローカー URL)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">JMS ブローカーの URL。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Username (ユーザー名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">JMS ブローカーに接続するために使用するユーザー名。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Password (パスワード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">JMS ブローカーに接続するために使用するパスワード。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>
5. **\[Save (保存)\]**​ をクリックします。

## [](#関連情報)関連情報

[Partner Manager ランタイムアプリケーションのデプロイ](https://docs.mulesoft.com/jp/partner-manager/latest/deploy-partner-manager)