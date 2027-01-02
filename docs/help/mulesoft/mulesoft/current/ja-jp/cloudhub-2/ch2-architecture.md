---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a6eca3fff942e238a56e9450937faa4c9a5fc95a4742875f9134eb7c5fbf4c4d
title: CloudHub 2.0 アーキテクチャ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub-2/ch2-architecture.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub-2/ch2-architecture
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 36ecebb8e07c7bcf2bd058ea5203e88561c2803be3eab18bcdf4c617495be5c8
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
# CloudHub 2.0 アーキテクチャ

CloudHub 2.0 のセキュリティや可用性を理解するには、CloudHub 2.0 の背後にあるアーキテクチャを理解する必要があります。

CloudHub 2.0 アーキテクチャは、Anypoint Platform サービスと共有グローバルリージョンの 2 つの主要コンポーネントで構成されます。 これらの 2 つのコンポーネントは、それらのコンポーネントへのアクセスに使用する Anypoint Runtime Manager と連携して、インテグレーションアプリケーションを実行します。

![CloudHub 2.0 アーキテクチャと 4 つのコールアウト](/mulesoft/current/ja-jp/cloudhub-2/_images/ch2-architecture.png)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 8.1632%;">
<col style="width: 25.5102%;">
<col style="width: 66.3266%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><img src="https://docs.mulesoft.com/jp/cloudhub-2/_images/blue-1.png" alt="1 インテグレーションアプリケーション" width="50%"></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#integrations-apps">インテグレーションアプリケーション</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ビジネスのインテグレーションロジックを実行するために作成して CloudHub 2.0 にデプロイするアプリケーション</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><img src="https://docs.mulesoft.com/jp/cloudhub-2/_images/blue-2.png" alt="2 Runtime Manager" width="50%"></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#runtime-manager">Runtime Manager</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>インテグレーションのデプロイや監視、ランタイムプレーンのセットアップを行うことができるユーザーインターフェース</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><img src="https://docs.mulesoft.com/jp/cloudhub-2/_images/blue-3.png" alt="3 プラットフォームサービス" width="50%"></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#platform-services">プラットフォームサービス</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アラート管理、ログ管理、アカウント管理、非公開スペース/セキュアデータゲートウェイ、負荷分散を提供する Anypoint Monitoring が含まれる共有 CloudHub 2.0 プラットフォームサービスと API</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><img src="https://docs.mulesoft.com/jp/cloudhub-2/_images/blue-4.png" alt="4 CloudHub 2.0" width="50%"></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#cloudhub-2-replicas">CloudHub 2.0</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>インテグレーションアプリケーションを実行する​<em>レプリカ</em>​ (Mule インスタンス) の拡張性の高いクラウド</p>
</div></div></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">デフォルトの (米国でホストされる) コントロールプレーンの <a href="https://status.mulesoft.com/" target="_blank" rel="noopener">status.mulesoft.com</a>​ および EU コントロールプレーンの <a href="https://eu1-status.mulesoft.com/" target="_blank" rel="noopener">eu1-status.mulesoft.com</a>​ では、Runtime Manager、プラットフォームサービス、CloudHub 2.0 のライブ状況と詳細なサービス履歴を表示できます。</td></tr></tbody></table>

## [](#integrations-apps)インテグレーションアプリケーション

インテグレーションアプリケーションは、Anypoint Studio を使用して作成したインテグレーションです。 これらのアプリケーションは、Salesforce からデータベースへのデータの同期、SOAP または REST API のパブリッシュ、ビジネスプロセスの複雑なオーケストレーションの作成など、あらゆる作業を実行できます。

インテグレーションアプリケーションの作成やデプロイについての詳細は、​[CloudHub 2.0 の概要](https://docs.mulesoft.com/jp/cloudhub-2/) and [CloudHub 2.0 へのアプリケーションのデプロイ](https://docs.mulesoft.com/jp/cloudhub-2/ch2-deploy)​を参照してください。

## [](#runtime-manager)Runtime Manager

Runtime Manager は、 [Anypoint Platform](https://anypoint.mulesoft.com)​ に統合されています。 実行時にインテグレーションアプリケーションをデプロイおよび管理するには、Anypoint Platform ログイン情報を使用してサインインします。 コンソールには、プラットフォームサービスの有益な監視情報が表示されます。また、コンソールはアプリケーションレベルとアカウントレベルの両方の管理に対応する包括的なダッシュボードとしても機能します。

システム管理者アカウントを所持しているユーザーは、Anypoint Platform を使用して、組織の他のユーザーを追加および管理したり、ユーザーロールを定義したり、Sandbox 環境を作成および管理したりできます。 詳細は、[アクセス管理について](https://docs.mulesoft.com/jp/access-management/)を参照してください。

## [](#platform-services)プラットフォームサービス

プラットフォームサービスは、プラットフォームのあらゆる側面の調整を担当します。 アプリケーションのデプロイメントの調整、インテグレーションの監視、分析データの提供、アプリケーションデータの保存、スケジュール済みジョブの実行などを行います。 また、これらのサービスの多くは、CloudHub 2.0 REST API を介して公開されています。

## [](#cloudhub-2-replicas)CloudHub 2.0 レプリカ

_レプリカ_​は、CloudHub 2.0 のインテグレーションアプリケーションを実行する Mule Runtime Engine の専用のインスタンスです。

レプリカには、次の特性があります。

**容量**

各レプリカには、データを処理するための特定の容量があります。 レプリカのサイズは、アプリケーションの設定時に選択します。

**分離**

各レプリカは、ほかのすべてのアプリケーションから隔離されたコンテナで実行されます。

**管理**

各レプリカは個別にデプロイおよび監視されます。

**地域**

各レプリカは、特定のグローバルリージョン (米国、EU、アジア太平洋など) で実行されます。

レプリカのメモリ容量と処理能力は、アプリケーションレベルでの設定方法によって異なります。

各レプリカサイズの計算容量、メモリ容量、およびストレージ容量は異なります。

使用可能ないずれかの vCore サイズを選択して、レプリカを垂直方向にスケールできます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">vCore サイズ</th>
<th class="tableblock halign-left valign-top">メモリ合計</th>
<th class="tableblock halign-left valign-top">ヒープメモリ</th>
<th class="tableblock halign-left valign-top">ストレージ</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>0.1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1.2 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>480 MB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>0.2</p>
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
<p>0.5</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.6 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1.3 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>10 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1</p>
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
<p>1.5</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>6 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>20 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>20 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.5</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>9.5 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.75 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>20 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>11 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>5.5 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>20 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3.5</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>13 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>6.5 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>20 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>15 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>7.5 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>20 GB</p>
</div></div></td>
</tr>
</tbody>
</table>

1 vCore 未満のレプリカ:

- 小さいワークロードのアプリケーションで CPU と I/O が制限される
- 短期間、より高い CPU 速度に上げることができる
    
    この機能は、アプリケーションの起動時間の向上に役立つほか、まれに発生する大きなワークロードの処理に役立ちます。アプリケーションのバーストは、ノードのリソースの可用性に依存し、発生は保証されません。一貫したパフォーマンスが必要な場合は、vCore の多いレプリカを使用してください。

1 つ以上の vCore のレプリカは、パフォーマンスが一貫します。

各レプリカには、システムとアプリケーションの両方のストレージで使用する最小限の 8 GB のストレージがあります。 アプリケーションでより多くのストレージが必要な場合 (冗長ログなど) は、2 以上の vCore のレプリカを使用して、アプリケーションが ​`/tmp`​ の追加のストレージにアクセスできるようにしてください。

すべての実行中のアプリケーションがレプリカの使用量に含まれます。停止したアプリケーションは含まれません。

アプリケーションで、使用可能な量より多くの vCore を必要とする場合、CloudHub 2.0 ではアプリケーションを作成することはできますが、追加の vCore が使用可能になるまでアプリケーションを開始できません。 vCore の割り当てを増やすには、アプリケーションを停止または削除するか、アカウントマネージャーに連絡してサブスクリプションの vCore の割り当てを増やすよう依頼してください。

CloudHub 2.0 にデプロイされたアプリケーションのメタ領域の制限は、レプリカサイズに関係なく現在のところ 256 MB となっています。 メタ領域の初期サイズは 128 MB で、メタ領域がこのしきい値に達すると、メタ領域のガベージコレクションが開始されます。

永続的なキューに複数のレプリカを追加することで、アプリケーションを水平方向にスケールできます。 [「レプリカのスケールアウト」](https://docs.mulesoft.com/jp/cloudhub-2/ch2-clustering#replica-scale-out)​を参照してください。

CloudHub 2.0 は、レプリカを監視して正常に動作していることを確認し、必要に応じてアプリケーションを自動的に再起動します。

## [](#anypoint-インテグレーションユーザーのための-cloudhub-2-0-のリソーシング)Anypoint インテグレーションユーザーのための CloudHub 2.0 のリソーシング

組織で Anypoint Integration Starter パッケージまたは Anypoint Integration Advanced パッケージを使用している場合、CloudHub 2.0 はアプリケーションデプロイメントのためにレプリカサイズ設定を使用します。アプリケーションのプロファイルまたはサイズに基づいて次のレプリカサイズの中から選択し、vCore に関連して同等のものを表示できます。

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
<th class="tableblock halign-left valign-top">製品</th>
<th class="tableblock halign-left valign-top">同等の vCore サイズ</th>
<th class="tableblock halign-left valign-top">メモリ合計</th>
<th class="tableblock halign-left valign-top">ヒープメモリ</th>
<th class="tableblock halign-left valign-top">ストレージ</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>mule.nano</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>0.05</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>0.5 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>mule.micro</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>0.1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>0.5 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>mule.micro.mem</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>0.1</p>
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
<p>mule.small</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>0.2</p>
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
<p>mule.medium</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>0.5</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1.5 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>10 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>mule.medium.mem</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>0.5</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>5 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.5 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>10 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>mule.large</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1</p>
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
<p>mule.large.mem</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>12 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>mule.xlarge</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>7 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3.5 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>20 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>mule.xlarge.mem</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>12 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>6 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>20 GB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>mule.2xlarge.mem</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>15 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>7.5 GB</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>20 GB</p>
</div></div></td>
</tr>
</tbody>
</table>

サフィックス ​`.mem`​ が付いたレプリカサイズは、同じ計算を使用するメモリ負荷の高いオプションです。

毎月のパッチサイクル中に、アプリケーションは自動的に同等のレプリカサイズに移行されます。Runtime Manager UI または Mule Maven プラグインを使用してアプリケーションをデプロイできます。​`target.deploymentSettings`​ の ​`instanceType`​ という新しい項目を活用して、Application Manager Experience API を使用することもできます。詳細は、[API コミュニティマネージャー](https://docs.mulesoft.com/jp/api-community-manager/)を参照してください。

## [](#shared-global-regions)共有グローバルリージョン

CloudHub 2.0 は、世界のさまざまなリージョン (北米、南米、欧州、アジア太平洋) でアプリケーションをデプロイする機能を提供しています。

このグローバルな分散により、各自のサービスに最も近い場所でインテグレーションをホストできるため、レイテンシーが減少します。 また、EU データ保護指令などの地域の法律に準拠することもできます。 US コントロールプレーンと MuleSoft Government Cloud コントロールプレーンの場合、MuleSoft では米国で管理コンソールとプラットフォームサービスをホストします。 EU クラウドコントロールプレーンの場合、MuleSoft ではこれらのサービスをヨーロッパでホストします。

アプリケーションをデプロイするリージョンによって、アプリケーションについて指定されるドメインが決まります。

CloudHub 2.0 で要求のルーティングに使用されるロードバランサーは、アプリケーションと同じリージョンに存在します。

### [](#regions-and-dns-records)ランタイムプレーンリージョンおよび DNS レコード

アプリケーションをどのリージョンにデプロイするかに応じて、インテグレーションの DNS レコードとロードバランサーが変わる場合があります。 各リージョンでアプリケーションがどの DNS レコードを使用できるかについて次の表にまとめました。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 11.1111%;">
<col style="width: 7.4074%;">
<col style="width: 22.2222%;">
<col style="width: 29.6296%;">
<col style="width: 29.6297%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Region Name (リージョン名)</th>
<th class="tableblock halign-left valign-top">リージョン</th>
<th class="tableblock halign-left valign-top">対象 ID</th>
<th class="tableblock halign-left valign-top">DNS レコードの例</th>
<th class="tableblock halign-left valign-top">対象名</th>
</tr>
</thead>
<tbody>
<tr>
<th class="tableblock halign-left valign-top" colspan="5"><p class="tableblock">US クラウド: ランタイムプレーンリージョン</p></th>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>米国東部 (北バージニア)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>usa-e1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>cloudhub-us-east-1</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>myapp-​<em>uniq-id</em>​.<em>shard</em>.usa-e1.cloudhub.io</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Cloudhub-US-East-1</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>米国東部 (オハイオ)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>usa-e2</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>cloudhub-us-east-2</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>myapp-​<em>uniq-id</em>​.<em>shard</em>.usa-e2.cloudhub.io</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Cloudhub-US-East-2</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>米国西部 (北カリフォルニア)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>usa-w1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>cloudhub-us-west-1</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>myapp-​<em>uniq-id</em>​.<em>shard</em>.usa-w1.cloudhub.io</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Cloudhub-US-West-1</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>米国西部 (オレゴン)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>usa-w2</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>cloudhub-us-west-2</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>myapp-​<em>uniq-id</em>​.<em>shard</em>.usa-w2.cloudhub.io</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Cloudhub-US-West-2</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>カナダ (中央部)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>can-c1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>cloudhub-ca-central-1</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>myapp-​<em>uniq-id</em>​.<em>shard</em>.can-c1.cloudhub.io</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Cloudhub-CA-Central-1</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>南米 (サンパウロ)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>bra-s1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>cloudhub-sa-east-1</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>myapp-​<em>uniq-id</em>​.<em>shard</em>.bra-s1.cloudhub.io</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Cloudhub-SA-East-1</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アジア太平洋 (シンガポール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>sgp-s1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>cloudhub-ap-southeast-1</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>myapp-​<em>uniq-id</em>​.<em>shard</em>.sgp-s1.cloudhub.io</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Cloudhub-AP-Southeast-1</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アジア太平洋 (シドニー)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>aus-s1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>cloudhub-ap-southeast-2</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>myapp-​<em>uniq-id</em>​.<em>shard</em>.aus-s1.cloudhub.io</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Cloudhub-AP-Southeast-2</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アジア太平洋 (東京)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>jpn-e1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>cloudhub-ap-northeast-1</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>myapp-​<em>uniq-id</em>​.<em>shard</em>.jpn-e1.cloudhub.io</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Cloudhub-AP-Northeast-1</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>EU (アイルランド)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>irl-e1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>cloudhub-eu-west-1</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>myapp-​<em>uniq-id</em>​.<em>shard</em>.irl-e1.cloudhub.io</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Cloudhub-EU-West-1</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>EU (フランクフルト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>deu-c1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>cloudhub-eu-central-1</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>myapp-​<em>uniq-id</em>​.<em>shard</em>.deu-c1.cloudhub.io</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Cloudhub-EU-Central-1</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>EU (ロンドン)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>gbr-e1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>cloudhub-eu-west-2</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>myapp-​<em>uniq-id</em>​.<em>shard</em>.gbr-e1.cloudhub.io</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Cloudhub-EU-West-2</code>​</p>
</div></div></td>
</tr>
<tr>
<th class="tableblock halign-left valign-top" colspan="5"><p class="tableblock">EU クラウド: ランタイムプレーンリージョン</p></th>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>EU (アイルランド)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>irl-e1.eu1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>cloudhub-eu-west-1</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>myapp-​<em>uniq-id</em>​.<em>shard</em>.irl-e1.eu1.cloudhub.io</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Cloudhub-EU-West-1</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>EU (フランクフルト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>deu-c1.eu1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>cloudhub-eu-central-1</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>myapp-​<em>uniq-id</em>​.<em>shard</em>.deu-c1.eu1.cloudhub.io</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Cloudhub-EU-Central-1</code>​</p>
</div></div></td>
</tr>
<tr>
<th class="tableblock halign-left valign-top" colspan="5"><p class="tableblock">カナダクラウド: ランタイムプレーンリージョン</p></th>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>カナダ (中央部)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>can-c1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>cloudhub-ca-central-1</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>myapp-uniq-id.can-c1.ca1.cloudhub.io</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Cloudhub-CA-Central-1</code>​</p>
</div></div></td>
</tr>
<tr>
<th class="tableblock halign-left valign-top" colspan="5"><p class="tableblock">日本クラウド: ランタイムプレーンリージョン</p></th>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アジア太平洋 (東京)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>jpn-e1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>cloudhub-ap-northeast-1</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>myapp-uniq-id.jpn-e1.jp1.cloudhub.io</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Cloudhub-AP-Northeast-1</code></p>
</div></div></td>
</tr>
</tbody>
</table>

たとえば、​`myapp`​ という名前のアプリケーションをカナダ (中央部) にデプロイする場合、アプリケーションにアクセスするために使用されるドメインは ​`myapp-​_uniq-id_​._shard_.can-c1.cloudhub.io`​ になります。

CloudHub 2.0 バックエンドサービスによって、次の値が決定されます。

`uniq-id`​

一意性を確保するためにアプリケーション名に追加される 6 桁の値 (​`a9cdqr`​ など)。

`shard`​

アプリケーションがデプロイされる非公開スペースに関連付けられた 6 桁の値 (​`q9opcf`​ など)。

アプリケーションがデプロイされる共有スペースに関連付けられた 6 桁の値とそれに続くハイフン (​`-`​) と数値 (​`bsb3v6-2`​ など)。

CloudHub 2.0 は、各非公開スペースに ​`shard`​ の値を割り当てます。 共有スペースにデプロイされたアプリケーションの場合、各リージョンに複数の ​`shard`​ 値がある可能性があります。アプリケーションが停止または再起動されても、​`shard`​ 値は変更されません。ただし、共有スペースでアプリケーションが削除されて再デプロイされると、​`shard`​ 値は変更される場合があります。

DNS レコードは各コントロールプレーンで一意です。 EU コントロールプレーンは、US コントロールプレーンがサポートするリージョンの一部をサポートしますが、DNS レコードは異なります。 EU コントロールプレーンについての詳細は、[EU コントロールプレーンについて](https://docs.mulesoft.com/jp/eu-control-plane/)を参照してください。

たとえば、US コントロールプレーンを使用していてそれをアイルランドリージョンにデプロイした場合、外部および内部の IP アドレスの DNS レコードは ​`myapp-​_uniq-id_​._shard_.irl-e1.cloudhub.io`​ および ​`myapp-​_uniq-id_​.internal-​_shard_​.irl-e1.cloudhub.io`​ になります。

## [](#マルチテナンシー)マルチテナンシー

サービスに応じてさまざまなレベルのセキュリティと分離が必要になるため、プラットフォームでは 3 つの異なるレベルのマルチテナンシーが提供されます。

- 共有グローバルリージョンは、仮想マシン (VM) のマルチテナントクラウドです。
    
    これらの VM は、他に影響を与えずにインテグレーションでカスタムコードを実行するために必要なセキュリティと分離を提供します。
- 必要に応じて、アプリケーションを実行する CloudHub 2.0 の仮想、非公開、および分離領域である、シングルテナントの​_非公開スペース_​を作成できます。
    
    詳細は、[非公開スペース](https://docs.mulesoft.com/jp/cloudhub-2/ch2-private-space-about)を参照してください。
- 管理コンソールとプラットフォームサービスは、すべてのテナントで同じ Web UI、監視サービス、ロードバランサーを共有する、​_「すべてを共有する」_​アーキテクチャで構成されています。
    
    これらのサービスは、データを処理したり送信したりすることはありません。

## [](#可用性と拡張性)可用性と拡張性

CloudHub 2.0 は、冗長性、インテリジェントな回復、ダウンタイムなしの更新などにより、可用性と拡張性が高くなるように設計されています。 また、​[クラスタリング](https://docs.mulesoft.com/jp/cloudhub-2/ch2-clustering)​を使用してスケーリングと信頼性の向上を実現することもできます。

### [](#冗長性のあるプラットフォーム)冗長性のあるプラットフォーム

CloudHub 2.0 のすべてのプラットフォームサービス (負荷分散や API レイヤーなど) には 1 つ以上の冗長性レイヤーが組み込まれており常に 2 つ以上のデータセンターで使用できます。 どのデータセンターも 60 マイル以上離れています。 この冗長性により、1 つのデータセンターが停止しても、プラットフォームを引き続き使用できます。

### [](#インテリジェントな回復)インテリジェントな回復

CloudHub 2.0 は、レプリカの問題を監視し、問題から回復する自己回復メカニズムを提供します。 基盤となるハードウェアに障害が発生すると、プラットフォームによって自動的にアプリケーションが新しいレプリカに移行されます。 アプリケーションがクラッシュすると、カスタムコードの問題が原因でも、基盤となるスタックのバグが原因でも、プラットフォームでクラッシュを認識し、自動的にレプリカを再デプロイできます。

### [](#ダウンタイムなしの更新)ダウンタイムなしの更新

CloudHub 2.0 では、アプリケーションを実行時に更新できるため、HTTP API のエンドユーザーのダウンタイムはありません。 アプリケーションでローリング更新デプロイメントモデルを使用している場合、CloudHub 2.0 は、アプリケーションの更新がデプロイメントされている間、アプリケーションの古いバージョンを実行し続けます。 ドメインは、新しくアップロードされたバージョンが完全に開始されるまで古いバージョンのアプリケーションを参照します。 これにより、新しいバージョンのアプリケーションを開始している間も古いアプリケーションからの要求を引き続き処理できます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">ローリング更新デプロイメントモデルを使用しているアプリケーションでは、まれに長い処理中の要求が猶予期間中に完了しないことがあります。その場合、アプリケーションの古いインスタンスをアップグレード中に再起動する必要があるため、ダウンタイムがゼロであることは保証されません。</td></tr></tbody></table>

### [](#クラスタリング)クラスタリング

クラスタリングを使用すると、CloudHub 2.0 のアプリケーションで拡張性、ワークロードの分散、信頼性の向上を実現できます。 これらの機能は、拡張性の高い負荷分散サービスとレプリカのスケールアウト機能によって提供されます。

詳細は、[クラスタリング](https://docs.mulesoft.com/jp/cloudhub-2/ch2-clustering)を参照してください。

#### [](#スケールアウトとデータセンターの冗長性)スケールアウトとデータセンターの冗長性

[クラスタリング](https://docs.mulesoft.com/jp/cloudhub-2/ch2-clustering)​を使用すると、複数のレプリカをアプリケーションに追加して、水平方向にスケールできます。 CloudHub は、自動的に同じアプリケーションで複数のレプリカを 2 つ以上のデータセンターで分散し、最大限の信頼性を確保します。

アプリケーションを 2 つ以上のレプリカにデプロイすると、HTTP 負荷分散サービスはこれらのレプリカで要求を分散します。これにより、サービスを水平方向にスケールできます。 CloudHub は、ラウンドロビンベースで要求を分散します。

## [](#アプリケーション監視と自動再起動)アプリケーション監視と自動再起動

CloudHub 2.0 はすべてのアプリケーションを監視し、必要に応じて自動的に再起動するため、ユーザーが介入しなくてもアプリケーションが回復されます。

CloudHub 2.0 は、アプリケーションが再起動中であることを知らせる通知を表示し、その後で再起動の成功または失敗を報告する通知を表示します。

ログに再起動プロシージャーの詳細が表示されます。 アプリケーションが応答しなくなった場合に、アラートと診断情報を受信することもできます。詳細は、[アプリケーションアラートの設定](https://docs.mulesoft.com/jp/cloudhub-2/ch2-config-app-alerts)を参照してください。

## [](#セキュリティ)セキュリティ

CloudHub 2.0 アーキテクチャは、インテグレーションのセキュアなプラットフォームを提供します。

CloudHub 2.0 は、ペイロードデータの検査や保存、または直接のやりとりを行いません。 CloudHub レプリカは、各アプリケーションに独自のコンテナを提供することで、データの転送および処理に対応するセキュアな機能を提供します。 これにより、ペイロードのセキュリティを確保するためのテナント間の完全な分離と、他のテナントのコードからの隔離が実現します。

CloudHub 2.0 は、CloudHub レプリカから監視データ、分析データ、ログデータを収集したり、ユーザーの代わりにアクションを実行したりできます。 プラットフォームサービスと CloudHub 間のすべての通信は、SSL とクライアント証明書認証を使用して保護されるため、認証されていないパーティはデータを読み取ることができず、不正なアクションを開始できません。

[アプリケーションのプロパティ値を保護](https://docs.mulesoft.com/jp/cloudhub-2/ch2-protect-app-props)​することもできます。 保護されたプロパティ値は、どのユーザーも参照したり取得したりできません。 これらの保護されたアプリケーション値は暗号化され、Anypoint Security シークレットマネージャーに保存されます。その後、ユーザー組織ごとに暗号化されます。

MuleSoft セキュリティについての詳細は、 [「Anypoint Cloud Security & Compliance (Anypoint クラウドセキュリティおよびコンプライアンス)」ホワイトペーパー](https://mulesoft.com/downloads/whitepapers/security-whitepaper.pdf)​を参照してください。

## [](#関連情報)関連情報

- [CloudHub 2.0 にデプロイされたアプリケーションの管理](https://docs.mulesoft.com/jp/cloudhub-2/ch2-manage-apps)
- [CloudHub 2.0 にデプロイされたアプリケーションの監視](https://docs.mulesoft.com/jp/cloudhub-2/ch2-monitor-apps)
- [アプリケーションプロパティ値の保護](https://docs.mulesoft.com/jp/cloudhub-2/ch2-protect-app-props)
- [アプリケーションアラートの設定](https://docs.mulesoft.com/jp/cloudhub-2/ch2-config-app-alerts)
- [status.mulesoft.com](https://status.mulesoft.com/)
- [eu1-status.mulesoft.com](https://eu1-status.mulesoft.com/)
- [「Anypoint Cloud Security & Compliance (クラウドセキュリティおよびコンプライアンス)」ホワイトペーパー](https://mulesoft.com/downloads/whitepapers/security-whitepaper.pdf)
- [デプロイメントオプション](https://docs.mulesoft.com/jp/runtime-manager/deployment-strategies)