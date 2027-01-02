---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8a2a348fcfa98efcfe7cec097a50614599a10d07c74c5e0f9fa2808ebf1d53bb
title: Runtime Fabric の要件と制限事項
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/2.8/limitations-self.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/2.8/limitations-self
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8e15fa9a01260c7a10b38a2e866bcbbe216d81190068ce4f06ceae81f2ba0962
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.8"
latest: false
---
# Runtime Fabric の要件と制限事項

Anypoint Runtime Fabric のインストール、設定、管理を行う前に、次の要件と制限事項を確認してください。

## [](#license-compliance)MuleSoft ライセンスコンプライアンス

お客様は、常に MuleSoft のライセンス規約に準拠する必要があります。準拠の条件は以下のいずれかになります。

1. 各 Mule アプリケーションレプリカに割り当てられている CPU 制限の合計がライセンスされている合計数量以下である。
2. Mule アプリケーションを実行している Runtime Fabric ワーカーノードによって提供されている合計 CPU 容量がライセンスされている数量以下である。

Runtime Fabric 使用状況レポートについては、​[「Runtime Fabric Compliance Tracking (Runtime Fabric コンプライアンス追跡)」](https://docs.mulesoft.com/jp/general/usage-metrics#rtf-compliance-tracking)​を参照してください。

## [](#制限事項)制限事項

Runtime Fabric の制限事項を次の表に示します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">制限事項</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ノード種別</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">VM ベースのノードが必要です。たとえば、Fargate はサポートされていません。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションあたりのレプリカ数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションあたりのレプリカの最大数は 16 です。*</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric あたりの関連付けられた環境数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric は任意のビジネスグループの最大 200 個の環境に関連付けることができます。たとえば、開発環境および本番環境を組織 A に関連付けて別の開発環境を組織 B に関連付けた場合、3 つの環境の関連付けがあることになります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ビジネスグループ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ビジネスグループの組織あたり最大 50 個の Runtime Fabric を作成できます。サブ組織には、別のサブ組織と共有される Runtime Fabric に加えて、最大 50 個の Runtime Fabric を含めることができます。たとえば、親組織 A とその子組織 B の場合、組織 A に 50 個の Runtime Fabric、組織 B に 50 個の Runtime Fabric を含めることができます。 組織 A の 50 個の Runtime Fabric をすべて組織 B と共有することもでき、その結果、組織 B のリストビューには合計 100 個の Runtime Fabric が表示されます。</p></td>
</tr>
</tbody>
</table>

Runtime Fabric では、すべてのフォームでアプリケーションあたり最大 16 個のレプリカがサポートされます。ただし、使用状況価格設定と水平ポッド自動スケーリング機能を使用している場合はこの限りではありません。その場合、アプリケーションあたりのレプリカの最大数は 8 のままです。

## [](#runtime-fabric-k8s-クラスター内でのサードパーティ製ソフトウェアの使用)Runtime Fabric K8s クラスター内でのサードパーティ製ソフトウェアの使用

サードパーティソフトウェアと Runtime Fabric ソフトウェアまたは Mule デプロイメントとの間の分離を確実にするために、認証済みの名前空間機能を使用することが想定されています。サードパーティソフトウェアは、rtf 固有ではない名前空間にインストールして、Runtime Fabric や Mule Runtime Engine の機能に干渉しないようにしてください。

## [](#how-antivirus-and-dpi-software-impacts-runtime-fabric-functionality)ウイルス対策ソフトウェアと DPI ソフトウェアの Runtime Fabric の機能への影響

Anypoint Runtime Fabric には特定のハードウェアおよび OS の要件があります。MuleSoft サポートでは、​[Runtime Fabric](https://docs.mulesoft.com/jp/runtime-fabric/2.8/)​ のインストールの前提条件で指定された要件の検証および認証に基づいてサポート SLA および重要度レベルを提供しています。

一部のサードパーティソフトウェアでは、ホストへのルートアクセス権が必要です。このようなソフトウェア (ウイルス対策ソフトウェアおよび DPI ソフトウェアを含むがこれに限定されない) が Runtime Fabric の動作および要件と干渉することがわかっています。MuleSoft サポートがウイルス対策ソフトウェアを検出した多くのサポートケースで、ポートのブロック、ノード間通信のブロック、Docker のデフォルトブリッジの削除、ファイルシステムへのアクセスの問題など、Runtime Fabric のインストール、アップグレード、通常の操作と干渉する問題が確認されています。

Runtime Fabric で異常な動作が見つかった場合は、サードパーティソフトウェア (ウイルス対策ソフトウェアや DPI ソフトウェアを含む) がその動作の原因となっているかを判断するため、これらのソフトウェアを無効にするよう要求される場合があります。これらのソフトウェアを無効にすることで適切な Runtime Fabric の機能が回復する場合には、そのソフトウェアパッケージと Runtime Fabric 間で互換性がないことを暗に示していると思われるため、サポートケースは解決済みであるとみなされます。

Runtime Fabric の特定のコンポーネントと干渉する従来のセキュリティツールを実行することが厳密に要求される場合は、この要件を満たせるように Kubernetes をサポートするベンダーおよびセキュリティエキスパートにサポートを依頼できます。クラウドプラットフォームベンダーでは多くの場合、 [Center for Internet Security (CIS) Kubernetes Benchmark](https://www.cisecurity.org/benchmark/kubernetes/)​ などのよく知られたセキュリティベンチマークと一貫性があるクラウド中心のコントロールが追加されます。

## [](#runtime-fabric-の要件)Runtime Fabric の要件

以降の説明で、Anypoint Runtime Fabric を実行するための全般的な要件を示します。

### [](#kubernetes-のサポート)Kubernetes のサポート

Runtime Fabric には、プロビジョニングされ運用可能な Kubernetes クラスターが必要です。​`rtfctl`​ コマンドラインユーティリティを使用して、環境が正しく設定されているかどうかを確認します。​[「Runtime Fabric のインストール」](https://docs.mulesoft.com/jp/runtime-fabric/2.8/install-self-managed)​を参照してください。

お使いの Runtime Fabric にサポートされている Kubernetes バージョンのリストについては、​[リリースノート](https://docs.mulesoft.com/jp/release-notes/runtime-fabric/runtime-fabric-release-notes-2.x.x)​を参照してください。

### [](#サポート対象のアーキテクチャ)サポート対象のアーキテクチャ

Anypoint Runtime Fabric には、x86-64 アーキテクチャを使用するワーカーノードが必要です。ARM ベースのノードはサポートされていません。

### [](#オペレーティングシステム)オペレーティングシステム

Anypoint Runtime Fabric は、Amazon EKS、AKS、GKE、または RedHat OpenShift でサポートされる Linux ディストリビューションで動作します。

### [](#ノードおよびリソース)ノードおよびリソース

一般に、Kubernetes ベンダーによって提供されるベストプラクティスに従って、可用性を確保し、インフラストラクチャの管理を簡略化します。

パフォーマンスを最適にするには、Runtime Fabric のインストールにはそれぞれの次が備わっている 2 つ以上のノードが必要です。

- 少なくとも 2 つの CPU コア
- 少なくとも 15 GiB の RAM
- 少なくとも 250 GiB の空きディスク容量

各 Anypoint Runtime Fabric インスタンスで実行するワークロードの量と種別に応じて、割り当てられるノード数とリソース量を調整します。

### [](#runtime-fabric-kubernetes-のロール)Runtime Fabric Kubernetes のロール

次の Runtime Fabric Cluster のロールにより、Kubernetes シークレットに保存されるデータが管理されます。

- `am-log-forwarder`
- `rtf:agent`​
- `rtf:certificate-renewal`
- `rtf-restricted`​
- `rtf:cluster-status`​
- `rtf:install`​
- `rtf:persistence-gateway-clro-read-only`​
- `rtf:upgrade`
- `rtf:mule-clusterip-service`

RTF エージェントなどの Runtime Fabric コンポーネントには、Runtime Fabric 機能の実行に関連する Kubernetes リソースを監視または更新するために、コンポーネントが実行されているクラスターから Kube API をコンシュームする正当なユースケースがあります。

### [](#anypoint-platform-のロールと権限)Anypoint Platform のロールと権限

Anypoint Runtime Fabric を適切に使用するには、Anypoint Platform アカウントに次の権限が必要です。

- Anypoint Platform ユーザーの権限を管理するには、​[Anypoint Access Management](https://docs.mulesoft.com/jp/access-management/)​ を使用するための権限が必要です。
- アプリケーションをデプロイおよび管理するには、次の権限を持っていることを確認してください。
    
    - Anypoint Runtime Manager を使用する権限
    - Anypoint Platform アカウントで有効になっている Exchange コントリビュータ権限
    - Runtime Manager の \[Applications (アプリケーション)\] ページでアプリケーションを表示するために必要な、アプリケーションと Runtime Fabric インスタンスに対する参照権限
- Runtime Fabric を使用するには、対応する環境の「Organization Administrators (組織のシステム管理者)」権限または「Manage Runtime Fabrics (Runtime Fabric の管理)」権限が必要です。
- Runtime Fabric インスタンスを削除するには、システム管理者に組織レベルの「Manage Runtime Fabrics (Runtime Fabric の管理)」権限が必要です。

### [](#ネットワーク設定)ネットワーク設定

Anypoint Runtime Fabric では、ネットワークポート、ホスト名、証明書を正しく機能するように IT 管理者が設定する必要があります。​[「Runtime Fabric をサポートするためのネットワークの設定」](https://docs.mulesoft.com/jp/runtime-fabric/2.8/install-self-managed-network-configuration)​を参照してください。

### [](#イングレスコントローラー)イングレスコントローラー

Runtime Fabric では、Kubernetes 環境で十分に動作するすべてのイングレスコントローラーがサポートされます。アプリケーションごとに専用のイングレスがあるデプロイメントモデルもサポートされます。既製のイングレスコントローラーのほとんどではこのモデルがサポートされています。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-important" title="Important"></i>
</td>
<td class="content">
<div class="paragraph">
<p>GKE と一緒に含まれているイングレスコントローラーのデフォルトの動作では、アプリケーションごとに個別の HTTP ロードバランサーを提供します。この動作が望ましくないと思われる場合は、可能な解決策を探すか、別のイングレスコントローラーを使用することを検討してください。詳細は、次の <a href="https://help.mulesoft.com/s/article/Default-Ingress-Controller-Behavior-with-Runtime-Fabric-on-GKE">KB 記事</a>​を参照してください。</p>
</div>
</td>
</tr>
</tbody></table>

### [](#ログ)ログ

Anypoint Monitoring では、Runtime Fabric にデプロイされたアプリケーションの​[ログデータ](https://docs.mulesoft.com/jp/monitoring/logs)​へのアクセスが提供されます。Anypoint Monitoring でログにアクセスするには、Anypoint Integration Advanced パッケージまたは Anypoint Platform の Titanium サブスクリプションが必要です。

Runtime Fabric にデプロイされたアプリケーションでは、​`stdout`​ に直接ログを記録するのが一般的な方法です。コンテナランタイムでは、ディスクのファイルにコンソールログを保存します。このファイルの保存場所はコンテナランタイムと設定によって異なります。詳細は Kubernetes 環境のドキュメントを参照してください。

### [](#外部ログ転送)外部ログ転送

Anypoint Runtime Fabric では、ログを外部システムに転送しません。自分でこの設定をインストールして管理する必要があります。Amazon EKS、AKS、または GKE で実行される Kubernetes 環境と互換性のある任意の外部ログ転送エージェントを使用できます。次のような一般的に使用されるログ転送エージェントがあります。

- Fluentbit

Runtime Fabric では Log4j アペンダーがサポートされています。

### [](#監視)監視

[Anypoint Monitoring](https://docs.mulesoft.com/jp/monitoring/)​ では、Runtime Fabric にデプロイされたアプリケーションや API ゲートウェイのメトリクスが提供されます。

メトリクスを収集するために、Anypoint Monitoring では Runtime Fabric の各アプリケーションデプロイメントの一部としてサイドカーコンテナを使用します。監視を管理する方法など、詳細は​[「Runtime Fabric にデプロイされたアプリケーションの監視」](https://docs.mulesoft.com/jp/runtime-fabric/2.8/manage-monitor-applications)​を参照してください。

Runtime Fabric ではサードパーティ監視ソリューションの統合はサポートされていません。