---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e1a164462398beb69409587937551afbbc92d027edad84c787cbe09b31ac1b57
title: Partner Manager のアーキテクチャ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/partner-manager-architecture.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-architecture
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8bff2852769fc0a34be78e7d550522f02a0f9a73cd8218161c4affe3205c2c9a
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# Partner Manager のアーキテクチャ

Anypoint Partner Manager を使用すると、B2B インテグレーションメッセージフローを、MuleSoft がホストする CloudHub iPaaS プラットフォームまたは Anypoint Runtime Fabric インスタンスにデプロイできます。

Partner Manager との B2B インテグレーションを設定する際の機能とユーザーエクスペリエンスはデプロイメント送信先に依存しませんが、ランタイムへの機能の実装が発生する場合は、基盤となるアーキテクチャに違いがあります。

設定済みのメッセージフローをデプロイすると、Partner Manager は、メッセージフローで使用されている設定を自動的に変換します。その後、エンドツーエンドの B2B 処理のオーケストレーションに必要な一連のアプリケーションを Mule インスタンスにデプロイし、更新します。このアプリケーションには以下が含まれます。

- 受信エンドポイントサービス
- ドキュメント処理サービス
- 複製サービス
- 送信エンドポイントサービス

![データが取引パートナーとバックエンドシステム間でどのように移動するかを示しているフローチャート](/mulesoft/current/ja-jp/partner-manager/latest/_images/pm-high-level-arch.png)

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">コールアウト</th>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/partner-manager/latest/_images/pm-annotation-1.png" alt="数字の 1 が含まれる丸"></span></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MuleSoft でホストされるクラウドコントロールプレーン。これにより、ユーザーはパートナープロファイルの設定、B2B インテグレーションメッセージフローの作成およびデプロイ、B2B トランザクションアクティビティの監視ができます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/partner-manager/latest/_images/pm-annotation-2.png" alt="数字の 2 が含まれる丸"></span></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信エンドポイントサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーのトランスポートプロトコル (AS2 や SFTP など) からインバウンド B2B メッセージまたは EDI メッセージを受信したり、組織のバックエンドシステムから HTTP、HTTPS、または SFTP を介してアウトバウンドアプリケーションメッセージを受信したりするサービス。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/partner-manager/latest/_images/pm-annotation-3.png" alt="数字の 3 が含まれる丸"></span></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ドキュメント処理サービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager での設定とマッピングに基づいて、受信した B2B メッセージの解析、検証、変換を行うコア B2B 処理エンジン</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/partner-manager/latest/_images/pm-annotation-4.png" alt="数字の 4 が含まれる丸"></span></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API 複製サービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コントロールプレーンおよびペイロードストレージ API へのトランスミッションおよびトランザクションアクティビティの更新を行う追跡サービス</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/partner-manager/latest/_images/pm-annotation-5.png" alt="数字の 5 が含まれる丸"></span></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信エンドポイントサービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変換されたインバウンドアプリケーションメッセージをトランスポートプロトコル (HTTP、HTTPS、SFTP など) を介して内部アプリケーション (ERP、請求、注文管理など) に配信したり、アウトバウンド B2B EDI ペイロードを AS2、HTTP、HTTPS、または SFTP を介してパートナーに配信したりするサービス</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><span class="image"><img src="https://docs.mulesoft.com/jp/partner-manager/latest/_images/pm-annotation-6.png" alt="数字の 6 が含まれる丸"></span></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ペイロードストレージ API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2B ペイロードデータをストレージソリューションに保存するための API</p></td>
</tr>
</tbody>
</table>

## [](#cloudhub-1-0-または-2-0-での-partner-manager)CloudHub 1.0 または 2.0 での Partner Manager

B2B インテグレーションメッセージフローを CloudHub 1.0、CloudHub 2.0 にデプロイすると、Anypoint MQ では処理フェーズ間でキューが使用されるため、B2B メッセージ処理の信頼性が向上します。Anypoint MQ では、デプロイメントプロセス中に同じリージョンまたは直近の使用可能なリージョンでキューが自動的に生成されます。

CloudHub 1.0 にデプロイするように設定された環境のランタイムアプリケーションは、アクセス管理の環境設定で定義された CloudHub リージョンにデプロイされます。

CloudHub 2.0 にデプロイするように設定された環境のランタイムアプリケーションは、アクセス管理の環境設定で定義された共有スペースまたは非公開スペースにデプロイされます。

新しいランタイムアプリケーションは、最初のデプロイメントと同じリージョンにデプロイされます。

![データが CloudHub をどのように通過するかを示している図](/mulesoft/current/ja-jp/partner-manager/latest/_images/cloudhub-deployment.png)

## [](#runtime-fabric-用の-partner-manager)Runtime Fabric 用の Partner Manager

メッセージフローを Runtime Fabric にデプロイすると、Partner Manager では処理フェーズ間で ActiveMQ キュー (ユーザーがセットアップして設定) が使用されるため、B2B メッセージ処理の信頼性が向上します。ActiveMQ の宛先 (キュー) は、ランタイムアプリケーションを通じて最初のトランザクションが処理されるときに自動的に作成されます。

![データ処理システムのアーキテクチャを示しているフローチャート](/mulesoft/current/ja-jp/partner-manager/latest/_images/rtf-deployment.png)

## [](#関連情報)関連情報

- [Partner Manager ランタイムアプリケーションのデプロイ](https://docs.mulesoft.com/jp/partner-manager/latest/deploy-partner-manager)
- [メッセージフローの設定と管理](https://docs.mulesoft.com/jp/partner-manager/latest/message-flows)