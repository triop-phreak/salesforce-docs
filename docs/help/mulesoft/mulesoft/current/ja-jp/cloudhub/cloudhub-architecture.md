---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a6e86db881b9b339b54c74d3f5d75b79ebd3a9c4adfe375f71abe2f389992651
title: CloudHub アーキテクチャ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub/cloudhub-architecture.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub/cloudhub-architecture
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ec631f057501f263a9b26ab6048113e708c0cb0ffe5e26ed0be376bff1e8d156
description: MuleSoft Documentation Site
products:
  - CloudHub
latest: true
---
# CloudHub アーキテクチャ

[CloudHub](https://docs.mulesoft.com/jp/cloudhub/)​ の目的は、マルチテナントのセキュアで拡張性と可用性の高いサービスとしてインテグレーションプラットフォーム (iPaaS) を企業に提供することです。CloudHub を最大限に活用するには、これらの目標を達成するために CloudHub プラットフォームの基盤となるメカニズムのしくみを理解する方法を理解する必要があります。

CloudHub は、Anypoint Platform の Anypoint Runtime Manager コンソールで管理します。Anypoint Studio、​[CloudHub REST API](https://docs.mulesoft.com/jp/cloudhub/cloudhub-api)​ または ​[Anypoint Platform コマンドラインインターフェース](https://docs.mulesoft.com/jp/anypoint-cli/latest/)​から​[デプロイ](https://docs.mulesoft.com/jp/cloudhub/deploying-to-cloudhub)​することもできます。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>オンプレミスや Anypoint Platform Private Cloud Edition (Anypoint PCE) などのさまざまなデプロイメントシナリオについての詳細は、​<a href="https://docs.mulesoft.com/jp/runtime-manager/deployment-strategies" class="xref page">「デプロイメントオプション」</a>​を参照してください。</p>
</div>
</td>
</tr>
</tbody></table>

セキュリティや可用性に対する CloudHub のアプローチを理解するには、CloudHub の背後にあるアーキテクチャを理解することが重要です。 CloudHub には、2 つの主要なコンポーネント (Anypoint プラットフォームサービスとワーカークラウド) があります。これらの 2 つのコンポーネントと、それらのコンポーネントへのアクセスに使用する Runtime Manager コンソールは、連携してインテグレーションアプリケーションを実行します。

![architecture diagram](/mulesoft/current/ja-jp/cloudhub/_images/architecture-diagram.png)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 8.6021%;">
<col style="width: 21.5053%;">
<col style="width: 69.8926%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><img src="https://docs.mulesoft.com/jp/cloudhub/_images/blue-1.png" alt="1 インテグレーションアプリケーション" width="40%"></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#インテグレーションアプリケーション">インテグレーションアプリケーション</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ビジネスのインテグレーションロジックを実行するために作成して CloudHub にデプロイするアプリケーション</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><img src="https://docs.mulesoft.com/jp/cloudhub/_images/blue-2.png" alt="2 Runtime Manager" width="40%"></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-manager">Runtime Manager</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>インテグレーションのデプロイや監視、アカウントの設定を行うことができるユーザーインターフェース</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><img src="https://docs.mulesoft.com/jp/cloudhub/_images/blue-3.png" alt="3 プラットフォームサービス" width="40%"></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#プラットフォームサービス">プラットフォームサービス</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アラート管理、ログ管理、アカウント管理、Virtual Private Cloud/セキュアデータゲートウェイ、負荷分散を提供する CloudHub Insight が含まれる共有 CloudHub プラットフォームサービスと API</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><img src="https://docs.mulesoft.com/jp/cloudhub/_images/blue-4.png" alt="4 CloudHub 2.0" width="40%"></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#グローバルワーカークラウド">グローバルワーカークラウド</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>インテグレーションアプリケーションを実行する​<em>ワーカー</em>​ (Mule インスタンス) の拡張性の高いクラウド</p>
</div></div></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">デフォルトの (米国でホストされる) コントロールプレーンの <a href="https://status.mulesoft.com/"><code>status.mulesoft.com</code></a>​ および EU コントロールプレーンの <a href="https://eu1-status.mulesoft.com/"><code>eu1-status.mulesoft.com</code></a>​ では、Runtime Manager コンソール、プラットフォームサービス、CloudHub ワーカークラウドのライブ状況と詳細なサービス履歴を表示できます。</td></tr></tbody></table>

## [](#インテグレーションアプリケーション)インテグレーションアプリケーション

インテグレーションアプリケーションは、Anypoint Studio を使用して作成したインテグレーションです。これらのアプリケーションは、Salesforce からデータベースへのデータの同期、SOAP または REST API のパブリッシュ、ビジネスプロセスの複雑なオーケストレーションの作成など、あらゆる作業を実行できます。

インテグレーションアプリケーションの作成やデプロイについての詳細は、​[「CloudHub」](https://docs.mulesoft.com/jp/cloudhub/)​および​[「CloudHub へのデプロイ」](https://docs.mulesoft.com/jp/cloudhub/deploying-to-cloudhub)​を参照してください。

## [](#runtime-manager)Runtime Manager

Runtime Manager コンソールは、 [Anypoint Platform](https://anypoint.mulesoft.com)​ に統合されています。実行時にインテグレーションアプリケーションをアップロードおよび管理するには、Anypoint Platform ログイン情報を使用してサインインします。コンソールには、プラットフォームサービスの有益な監視情報が表示されます。また、コンソールはアプリケーションレベルとアカウントレベルの両方の管理に対応する包括的なダッシュボードとしても機能します。

このコンソールで ​[CloudHub にデプロイ](https://docs.mulesoft.com/jp/cloudhub/deploying-to-cloudhub)​したり、​[他の登録済みサーバー](https://docs.mulesoft.com/jp/runtime-manager/deploying-to-your-own-servers)​にデプロイしたりできます。また、​[デプロイ済みアプリケーションを管理](https://docs.mulesoft.com/jp/runtime-manager/managing-deployed-applications)​することもできます。

システム管理者アカウントを所持しているユーザーは、Anypoint Platform を使用して、​[組織の他のユーザーを追加および管理したり、ユーザーロールを定義](https://docs.mulesoft.com/jp/access-management/managing-permissions)​したり、Sandbox 環境を作成および管理したりできます。

CloudHub についてのその他の一般情報は、​[「CloudHub」](https://docs.mulesoft.com/jp/cloudhub/)​を参照してください。

## [](#プラットフォームサービス)プラットフォームサービス

CloudHub のプラットフォームサービスは、プラットフォームのあらゆる側面の調整を担当します。アプリケーションのデプロイメントの調整、インテグレーションの監視、分析データの提供、アプリケーションデータの保存、スケジュール済みジョブの実行などを行います。また、これらのサービスの多くは、​[CloudHub REST API](https://docs.mulesoft.com/jp/cloudhub/cloudhub-api)​ を介して公開されています。

## [](#cloudhub-ワーカー)CloudHub ワーカー

_ワーカー_​は、CloudHub のインテグレーションアプリケーションを実行する Mule Runtime Engine の専用のインスタンスです。

ワーカーには、次の特性があります。

**容量**

各ワーカーには、データを処理するための特定の容量があります。ワーカーのサイズは、アプリケーションの設定時に選択します。

**分離**

各ワーカーは、他のすべてのアプリケーションから隔離されたコンテナで実行されます。

**管理可能性**

各ワーカーは個別にデプロイおよび監視されます。

**地域**

各ワーカーは、特定のワーカークラウド (米国、EU、アジア太平洋など) で実行されます。

ワーカーのメモリ容量と処理能力は、アプリケーションレベルでの設定方法によって異なります。

各ワーカーサイズの計算容量、メモリ容量、およびストレージ容量は異なります。 使用可能ないずれかのワーカーサイズを選択して、ワーカーを垂直方向にスケールできます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ワーカーサイズ</th>
<th class="tableblock halign-left valign-top">ワーカーメモリ</th>
<th class="tableblock halign-left valign-top">ヒープメモリ</th>
<th class="tableblock halign-left valign-top">ディスクストレージサイズ</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>0.1 vCore</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>500 MB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>0.2 vCore</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1 vCore</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>12 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2 vCore</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>40 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4 vCore</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>16 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>88 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 vCore</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>32 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>16 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>168 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>16 vCore</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>64 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>32 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>328 GB</p>
</div></div></td>
</tr>
</tbody>
</table>

0.1 vCore および 0.2 vCore のワーカー:

- 小さいワークロードのアプリケーションで CPU と I/O が制限される
- 短期間、より高い CPU 速度に上げることができる
    
    この機能は、アプリケーションの起動時間の向上に役立つほか、まれに発生する大きなワークロードの処理に役立ちます。 一貫したパフォーマンスが必要な場合は、vCore の多いワーカーを使用してください。

1 以上の vCore のワーカー:

- パフォーマンスが一貫している
- Mule バージョン 3.6.2 以降または API ゲートウェイバージョン 2.0.2 以降でのみ使用できる

各ワーカーには、システムとアプリケーションの両方のストレージで使用する 8 GB 以上のストレージが割り当てられており、約 3.0 GB が OS と Mule コンポーネントで使用されます。アプリケーションでより多くのストレージが必要な場合 (冗長ログなど) は、2 以上の vCore のワーカーを使用して、アプリケーションが追加のストレージにアクセスできるようにしてください。

実行中のアプリケーションのみがワーカーの使用量に含まれます。

アプリケーションで、使用可能な量より多くの vCore を必要とする場合、CloudHub ではアプリケーションを作成することはできますが、追加の vCore が使用可能になるまでアプリケーションを開始できません。 vCore の割り当てを増やすには、別のアプリケーションを停止するか、アカウントマネージャーに連絡してサブスクリプションの vCore の割り当てを増やすよう依頼してください。

CloudHub にデプロイされたアプリケーションのメタ領域のサイズは、ワーカーサイズに関係なく現在のところ無制限となっています。 メタ領域の初期サイズは 128 MB で、メタ領域がこのしきい値に達すると、メタ領域のガベージコレクションが開始されます。

複数のワーカーを追加して永続的なキューでワーカー間にワークロードを分散できるようにすることで、アプリケーションを水平方向にスケールできます。 [「ワーカーのスケールアウト」](https://docs.mulesoft.com/jp/cloudhub/cloudhub-fabric#worker-scale-out)​と​[「永続的なキュー」](https://docs.mulesoft.com/jp/cloudhub/cloudhub-fabric#persistent-queues)​を参照してください。

CloudHub は、ワーカーを監視して正常に動作していることを確認します。 自動再起動を有効にした場合、CloudHub は必要に応じてアプリケーションの再起動も行います。

## [](#グローバルワーカークラウド)グローバルワーカークラウド

CloudHub は、世界のさまざまなリージョン (北米、南米、欧州、アジア太平洋) でワーカークラウドを提供しています。 サポートされているリージョンの完全なリストについては、​[「リージョンサービス」](https://docs.mulesoft.com/jp/cloudhub/cloudhub-networking-guide#regional-services)​を参照してください。

このグローバルな分散により、各自のサービスに最も近い場所でインテグレーションをホストできるため、レイテンシーが減少します。 また、EU データ保護指令などの地域の法律に準拠することもできます。 US コントロールプレーンと US-Gov コントロールプレーンの場合、MuleSoft では米国で管理コンソールとプラットフォームサービスをホストします。 EU コントロールプレーンの場合、MuleSoft ではこれらのサービスをヨーロッパでホストします。

アプリケーションをデプロイするリージョンによって、アプリケーションについて指定されるドメインが決まります。 たとえば、​`myapp`​ という名前のアプリケーションをカナダ (中央部) にデプロイする場合、アプリケーションにアクセスするために使用されるドメインは ​`myapp.ca-c1.cloudhub.io`​ になります。要求のルーティングに使用されるロードバランサーは、アプリケーションと同じリージョンに存在します。

別のリージョンへのアプリケーションのデプロイについての詳細は、​[「CloudHub へのデプロイ」](https://docs.mulesoft.com/jp/cloudhub/deploying-to-cloudhub)​を参照してください。 CloudHub のセキュリティおよびコンプライアンスについての詳細は、 [「Anypoint Cloud Security & Compliance (Anypoint クラウドセキュリティおよびコンプライアンス)」ホワイトペーパー](https://www.mulesoft.com/lp/whitepaper/saas/cloud-security)​をダウンロードしてください。

## [](#ワーカーとマルチテナンシー)ワーカーとマルチテナンシー

サービスに応じてさまざまなレベルのセキュリティと分離が必要になるため、プラットフォームでは 2 つの異なるレベルのマルチテナンシーが提供されます。

- 第 1 に、ワーカークラウドは、仮想マシンのマルチテナントクラウドです。これらの VM は、他に影響を与えずにインテグレーションでカスタムコードを実行するために必要なセキュリティと分離を提供します。
- 第 2 に、管理コンソールとプラットフォームサービスは、すべてのテナントで同じ Web UI、監視サービス、ロードバランサーなどを共有する「すべてを共有する」アーキテクチャで構成されています。 これらのサービスは、データの処理や転送を行いません。

## [](#可用性と拡張性)可用性と拡張性

CloudHub は、冗長性、インテリジェントな回復、ダウンタイムなしの更新などにより、可用性と拡張性が高くなるように設計されています。また、​[高可用性機能](https://docs.mulesoft.com/jp/cloudhub/cloudhub-fabric)​によってスケーリングと信頼性の向上を実現できます。

### [](#冗長性のあるプラットフォーム)冗長性のあるプラットフォーム

CloudHub のすべてのプラットフォームサービス (負荷分散や API レイヤーなど) には 1 つ以上の冗長性レイヤーが組み込まれており、常に 2 つ以上のデータセンターで使用できます。どのデータセンターも 60 マイル以上離れています。この冗長性により、1 つのデータセンターが停止しても、プラットフォームを引き続き使用できます。

### [](#インテリジェントな回復)インテリジェントな回復

CloudHub は、ワーカークラウドの問題を監視し、問題から回復する自己回復メカニズムを提供します。基盤となるハードウェアに障害が発生すると、プラットフォームによって自動的にアプリケーションが新しいワーカーに移行されます。アプリケーションがクラッシュすると、カスタムコードの問題が原因でも、基盤となるスタックのバッグが原因でも、プラットフォームでクラッシュを認識し、​[自動的にワーカーを再起動](https://docs.mulesoft.com/jp/cloudhub/worker-monitoring#enabling-automatic-restarts)​できます。

アプリケーションの監視と自動再起動についての詳細は、​[「アプリケーション監視と自動再起動」](https://docs.mulesoft.com/jp/cloudhub/worker-monitoring)​を参照してください。

### [](#ダウンタイムなしの更新)ダウンタイムなしの更新

CloudHub では、アプリケーションを実行時に更新できるため、HTTP API のエンドユーザーのダウンタイムはありません。CloudHub は、アプリケーションの更新をデプロイしている間も古いバージョンのアプリケーションを引き続き実行します。ドメインは、新しくアップロードされたバージョンが完全に開始されるまで古いバージョンのアプリケーションを参照します。これにより、新しいバージョンのアプリケーションを開始している間も古いアプリケーションからの要求を引き続き処理できます。

### [](#高可用性)高可用性

高可用性機能を使用すると、CloudHub のアプリケーションで拡張性、ワークロードの分散、信頼性の向上を実現できます。これらの機能は、拡張性の高い負荷分散サービス、​[ワーカーのスケールアウト](https://docs.mulesoft.com/jp/cloudhub/cloudhub-fabric#worker-scaleout)​、​[永続的なキュー](https://docs.mulesoft.com/jp/cloudhub/cloudhub-fabric#persistent-queues)​機能によって提供されます。

#### [](#ワーカーのスケールアウトとデータセンターの冗長性)ワーカーのスケールアウトとデータセンターの冗長性

[高可用性機能](https://docs.mulesoft.com/jp/cloudhub/cloudhub-fabric)​を使用すると、複数のワーカーをアプリケーションに追加して、水平方向にスケールできます。CloudHub は、自動的に同じアプリケーションで複数のワーカーを 2 つ以上のデータセンターで分散し、最大限の信頼性を確保します。

アプリケーションを 2 つ以上のワーカーにデプロイすると、HTTP 負荷分散サービスはこれらのワーカーで要求を分散します。これにより、サービスを水平方向にスケールできます。要求は、ラウンドロビンベースで分散されます。

#### [](#永続的なキュー)永続的なキュー

永続的なキューにより、メッセージの損失がなくなり、HTTP 以外のワークロードを一連のワーカーで分散できます。たとえば、アプリケーションを複数のワーカーにデプロイする場合、永続的なキューを使用すると、ワーカー間の通信とワークロードの分散を実現できます。大きなファイルがキューに配置された場合、ワーカーはこれを分割して並列で処理できます。

また、永続的なキューでは、1 つ以上のワーカーまたはデータセンターがダウンしても、メッセージが確実に配信されます。永続的なキューにより、障害回復が促進され、ハードウェアまたはアプリケーションの障害に対する回復力を得られます。

ワーカーのスケールアウトと永続的なキューの詳細は、​[「高可用性」](https://docs.mulesoft.com/jp/cloudhub/cloudhub-fabric)​を参照してください。

## [](#セキュリティ)セキュリティ

CloudHub アーキテクチャは、インテグレーションのセキュアなプラットフォームを提供します。

ペイロードデータの保護は、非常に重要です。この目的を達成するために、CloudHub は、ペイロードデータの検査や保存、または直接のやりとりを行いません。CloudHub ワーカーは、各アプリケーションに独自の仮想マシンを提供することで、データの転送および処理に対応するセキュアな機能を提供します。これにより、ペイロードのセキュリティを確保するためのテナント間の完全な分離と、他のテナントのコードからの隔離が実現します。

CloudHub は、CloudHub ワーカーから監視データ、分析データ、ログデータを収集したり、ユーザーの代わりに CloudHub ワーカーでアクションを実行したりできます。CloudHub プラットフォームサービスとワーカークラウド間のすべての通信は、SSL とクライアント証明書認証を使用して保護されます。これにより、認証されていないパーティはデータを読み取ることができず、不正なアクションを開始できません。

[セキュアなプロパティ](https://docs.mulesoft.com/jp/cloudhub/secure-application-properties)​をアプリケーションバンドルの一部として読み込むこともできます。プロパティにセキュアフラグが設定されている場合、Runtime Manager コンソールでも表示できなくなります。実際には、アプリケーションを実行している CloudHub ワーカー以外の場所に伝播されなくなります。

セキュリティに関する MuleSoft のアプローチについての詳細は、 [「Anypoint Cloud Security & Compliance whitepaper (Anypoint クラウドセキュリティおよびコンプライアンス)」ホワイトペーパー](http://mulesoft.com/downloads/whitepapers/security-whitepaper.pdf)​を参照してください。

## [](#関連情報)関連情報

- [CloudHub ネットワークガイド](https://docs.mulesoft.com/jp/cloudhub/cloudhub-networking-guide)
- [CloudHub FAQ](https://docs.mulesoft.com/jp/cloudhub/cloudhub-faq)
- [デプロイメントオプション](https://docs.mulesoft.com/jp/runtime-manager/deployment-strategies)
- [メンテナンスおよびアップグレードポリシー](https://docs.mulesoft.com/jp/cloudhub/maintenance-and-upgrade-policy)
- [status.mulesoft.com](http://status.mulesoft.com/)
- [eu1-status.mulesoft.com](http://eu1-status.mulesoft.com/)
- [高可用性](https://docs.mulesoft.com/jp/cloudhub/cloudhub-fabric)
- [アプリケーション監視と自動再起動](https://docs.mulesoft.com/jp/cloudhub/worker-monitoring)
- [Amazon EC2 インスタンス種別](https://aws.amazon.com/ec2/instance-types/)