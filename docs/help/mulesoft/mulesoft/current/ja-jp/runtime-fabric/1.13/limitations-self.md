---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 18874522cd7c60829935d7d72f7764d9b9747d296fc749c07ed339142d71f2f9
title: 自己管理型 Kubernetes の Runtime Fabric の制限事項
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/1.13/limitations-self.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/1.13/limitations-self
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6e37d87c1c72607b763c2c7982daff078d2e5bee4e36374c6b30e4cee34d4504
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "1.13"
latest: false
---
# 自己管理型 Kubernetes の Runtime Fabric の制限事項

次の情報は、自己管理型 Kubernetes の Anypoint Runtime Fabric のインストール、設定、管理を行うときに重要です。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">制限事項</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">Runtime Fabric による適用</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ノード数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ノードの最大数は 400 です。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">推奨</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ノード種別</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">VM ベースのノードが必要です。たとえば、Fargate はサポートされていません。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションあたりのレプリカ数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションあたりのレプリカの最大数は 8 です。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ノードあたりのレプリカ数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ノードあたりのデプロイできるレプリカの最大数は 40 です。</p>
<p class="tableblock">バースティングの必要が生じた場合にレプリカ間でのコアを共有できるようにするために、実行するレプリカの数はコアあたり 20 ～ 25 個まで、ノードあたり最大 40 個までにしてください。これにより、レプリカが多すぎるために各ワーカーノードで実行されている Runtime Fabric の内部コンポーネントがオーバーロードになる事態を防ぐことができます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">推奨</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric あたりの関連付けられた環境数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric は任意のビジネスグループの最大 100 個の環境に関連付けることができます。たとえば、開発環境および本番環境を組織 A に関連付けて開発環境を組織 B に関連付けた場合、3 つの環境の関連付けがあることになります。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ビジネスグループ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ビジネスグループの組織あたり最大 50 個の Runtime Fabric を作成できます。サブ組織には、別のサブ組織で共有される Runtime Fabric に加えて、最大 50 個の Runtime Fabric を含めることができます。たとえば、親組織 A とその子組織 B がある場合、組織 A に 50 個の Runtime Fabric、組織 B に 50 個の Runtime Fabric を含めることができます。 組織 A の 50 個の Runtime Fabric をすべて組織 B と共有することもでき、その結果、組織 B のリストビューには合計 100 個の Runtime Fabric が表示されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
</tbody>
</table>

## [](#how-antivirus-and-dpi-software-impacts-runtime-fabric-functionality)ウイルス対策ソフトウェアと DPI ソフトウェアの Runtime Fabric の機能への影響

Anypoint Runtime Fabric には特定のハードウェアおよび OS の要件があります。MuleSoft サポートでは、​[VM/ベアメタル上の Runtime Fabric](https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-prereqs)​ と​[自己管理型 Kubernetes 上の Runtime Fabric](https://docs.mulesoft.com/jp/runtime-fabric/1.13/index-self-managed)​ のインストールの前提条件で指定されている要件の検証と認証に基づいて、サポート SLA と重要度レベルを提供しています。

一部のサードパーティソフトウェアでは、ホストへのルートアクセス権が必要です。このようなソフトウェア (ウイルス対策ソフトウェアおよび DPI ソフトウェアを含むがこれに限定されない) が Runtime Fabric の動作および要件と干渉することがわかっています。MuleSoft サポートがウイルス対策ソフトウェアを検出した多くのサポートケースで、ポートのブロック、ノード間通信のブロック、Docker のデフォルトブリッジの削除、ファイルシステムへのアクセスの問題など、Runtime Fabric のインストール、アップグレード、通常の操作と干渉する問題が確認されています。

Runtime Fabric で異常な動作が見つかった場合は、サードパーティソフトウェア (ウイルス対策ソフトウェアや DPI ソフトウェアを含む) がその動作の原因となっているかを判断するため、これらのソフトウェアを無効にするよう要求される場合があります。これらのソフトウェアを無効にすることで適切な Runtime Fabric の機能が回復する場合には、そのソフトウェアパッケージと Runtime Fabric 間で互換性がないことを暗に示していると思われるため、サポートケースは解決済みであるとみなされます。

Runtime Fabric の特定のコンポーネントと干渉する従来のセキュリティツールを実行することが厳密に要求される場合は、この要件を満たせるように Kubernetes をサポートするベンダーおよびセキュリティエキスパートにサポートを依頼できます。クラウドプラットフォームベンダーでは多くの場合、 [Center for Internet Security (CIS) Kubernetes Benchmark](https://www.cisecurity.org/benchmark/kubernetes/)​ などのよく知られたセキュリティベンチマークと一貫性があるクラウド中心のコントロールが追加されます。

## [](#ログ)ログ

Anypoint Monitoring では、Runtime Fabric にデプロイされたアプリケーションの​[ログデータ](https://docs.mulesoft.com/jp/monitoring/logs)​へのアクセスが提供されます。Anypoint Monitoring でログにアクセスするには、Anypoint Integration Advanced パッケージまたは Anypoint Platform の Titanium サブスクリプションが必要です。