---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e11ffb963653dc98b76abccd52241768276f038533a8c308cd65f68ed82b9c8f
title: フロー管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/flow-management.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/flow-management
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bf0ab69798f62ee5b2e63c5497b503d0beb0206a2af1d58212eb3215d2f4ba4d
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# フロー管理

 [![logo server active](https://docs.mulesoft.com/mulesoft/current/ja-jp/_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition](deployment-strategies#anypoint-platform-private-cloud-edition)

Runtime Manager UI を使用して、デプロイされたアプリケーション内の特定のフローを個別に開始または停止できます。 すべてのフローはデフォルトでアクティブです。

フロー管理機能は、CloudHub および Anypoint Runtime Fabric にデプロイされているアプリケーションでは使用できません。

フローに対してアクションを実行するには、目的のアプリケーションで​**「Manage Applications (アプリケーションの管理)」**​権限が必要です。

## [](#フローの開始と停止)フローの開始と停止

個々のフローは、​**\[Start (開始)\]**​ ボタンと ​**\[Stop (停止)\]**​ ボタンを使用してアクティブまたは非アクティブに設定できます。

アプリケーション内の 1 つ以上のフローを選択し、​**\[Start (開始)\]**​ ボタンまたは ​**\[Stop (停止)\]**​ ボタンをクリックします。

![flow management 983fd](/mulesoft/current/ja-jp/runtime-manager/_images/flow-management-983fd.png)

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">フローを開始しても、エンドポイントをトリガーしたことにはなりません。それ以前に非アクティブに設定されていた場合に、アクティブになるだけです。</td></tr></tbody></table>

## [](#フローを未管理に設定)フローを未管理に設定

一部のケースでは、目的の条件に従って、フローを自動的に開始および停止するようにアプリケーションを明示的にセットアップできます。このような場合には、この動作は Mule Runtime 自体の内部で実行されるアプリケーションのロジックによって実行され、Runtime Manager はこれらの変更の基となるロジックを認識しません。

各アプリケーションのデフォルトのフロー状況は \[unmanaged (未管理)\] になります。つまり、Mule Runtime 内で実行されるアプリケーションのロジックでセットアップされた動作に従ってフローでアクティブと非アクティブの状態を自由に切り替えることができます。

**\[Flow Management (フロー管理)\]**​ タブでフローの ​**\[Start (開始)\]**​ または ​**\[Stop (停止)\]**​ をクリックして、\[unmanaged (未管理)\] 状況を上書きできます。この場合、Mule Runtime が実行しようとする変更に関係なく、Runtime Manager は引き続き、フローのアクティブまたは非アクティブの状態を適用します。​**\[Unmanage (未管理)\]**​ をクリックすれば、いつでもフロー状況を \[unmanaged (未管理)\] リセットできます。

![flow management unmanage](/mulesoft/current/ja-jp/runtime-manager/_images/flow-management-unmanage.png)

## [](#関連情報)関連情報

- [フローメトリクス](https://docs.mulesoft.com/jp/runtime-manager/flow-metrics)
- [デプロイされたアプリケーションの管理](https://docs.mulesoft.com/jp/runtime-manager/managing-deployed-applications)
- [自分のサーバーでのアプリケーションの管理](https://docs.mulesoft.com/jp/runtime-manager/managing-applications-on-your-own-servers)
- [アプリケーションの監視](https://docs.mulesoft.com/jp/runtime-manager/monitoring)