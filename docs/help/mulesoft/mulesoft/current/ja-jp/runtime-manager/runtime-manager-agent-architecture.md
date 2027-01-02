---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f216d9bffac6475ba1c0562eb83716a2f618d7eb7850787dca83bc352b2646dd
title: Runtime Manager エージェントアーキテクチャ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/runtime-manager-agent-architecture.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/runtime-manager-agent-architecture
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 49a2c5e46ceb4a6073d9d7815e65f52b59f9ec9aa99da80fccda312e1a3f5238
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# Runtime Manager エージェントアーキテクチャ

 [![logo server active](https://docs.mulesoft.com/mulesoft/current/ja-jp/_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition](deployment-strategies#anypoint-platform-private-cloud-edition)

Anypoint Runtime Manager エージェントは Mule JAVA API をサービスとして公開する Mule プラグインで、ユーザーは外部システムから Mule インスタンスを操作および監視することができます。

このドキュメントでは、Runtime Manager エージェントのアーキテクチャと主要コンポーネントの概要を説明します。

## [](#runtime-manager-エージェントの主要コンポーネント)Runtime Manager エージェントの主要コンポーネント

### [](#mule-サービス)Mule サービス

Mule に接続します。このコンポーネントでは、トランスポート層 (メッセージがユーザーによって、またはユーザーに伝達される方法) は認識されません。

### [](#トランスポート)トランスポート

通信層を処理します。キープアライブ状況、セキュリティ、プロトコルが含まれます。

### [](#外部メッセージハンドラー)外部メッセージハンドラー

Web サービス API をユーザーに公開します。受信メッセージ (デプロイメント要求など) はすべて外部メッセージハンドラーによって処理されます。要求に応じて 1 つまたは複数の Mule サービスが実行されます。

### [](#内部メッセージハンドラー)内部メッセージハンドラー

Mule 通知を受信するたびに Mule サービスによってコールされます。

## [](#メッセージング)メッセージング

エージェントには、次に示すように Mule と通信を行う 3 通りの方法があります。

### [](#同期通信)同期通信

例: デプロイされたアプリケーションを取得する。

![synchronous](/mulesoft/current/ja-jp/runtime-manager/_images/synchronous.png)

### [](#非同期通信)非同期通信

例: デプロイし、デプロイメントフェーズについて通知する。

![非同期](/mulesoft/current/ja-jp/runtime-manager/_images/asynchronous-agent.png)

### [](#プッシュ通信)プッシュ通信

例: JMX 情報を外部システムにプッシュする。

![プッシュ](/mulesoft/current/ja-jp/runtime-manager/_images/push-agent.png)

## [](#アーキテクチャ図)アーキテクチャ図

エージェントのアーキテクチャは非常に単純です。

- トランスポートが通信を処理します。
- 外部メッセージハンドラーがメッセージをディスパッチします。
- サービスが Mule に接続します。
- 内部メッセージハンドラーが Mule 通知をディスパッチします。

3 種類 (同期、非同期、プッシュ) のメッセージそれぞれについて、各コンポーネントの相互動作を次の図に示します。

![アーキテクチャ](/mulesoft/current/ja-jp/runtime-manager/_images/architecture-agent.png)

## [](#コンポーネントの相互動作)コンポーネントの相互動作

コンポーネントの相互動作の典型的な順序を次に示します。

1. 外部システムがエージェントに要求を送信します。
2. 外部メッセージハンドラーが実行され、インターフェースを使用して Mule サービスをコールします。
3. Mule サービスが Mule をコールし、対応するアクションを実行します。
4. Mule が通知で応答します。
5. サービスがその通知をエージェントの通知にマップし、その通知種別を処理する内部メッセージハンドラーを見つけます。
6. 対応する内部メッセージハンドラーが実行されます。

## [](#runtime-manager-エージェント設定)Runtime Manager エージェント設定

Runtime Manager エージェントは起動時に `$MULE_HOME/conf/mule-agent.yml` ファイルから設定を読み込みます。このファイルにインストールの設定パラメーターを手動で追加し、編集する必要があります。形式は一目瞭然です。サンプルファイルをダウンロードできます。

インストール時に、クイックスタートスクリプトを使用して Runtime Manager エージェントを設定することもできます。詳細は、 [「Runtime Manager エージェントのインストールまたは更新」](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent)を参照してください。

## [](#設定可能なコンポーネント)設定可能なコンポーネント

コンポーネントの属性を `mule-agent.yml` ファイルで設定することができます。この目的のために、クラス属性に `@Configurable` として注釈を付けることができます。

```java
@Singleton
public class MyRequestHandler implements ExternalMessageHandler
{
    @Inject
    private MuleService muleService;

    @Configurable
    public String host;
    ...
}
```

## [](#runtime-manager-エージェントの-websocket-プロトコル)Runtime Manager エージェントの WebSocket プロトコル

エージェントへの WebSockets 経由の通信では HTTP プロトコルが実装されます。エージェントとの間で送受信されるすべてのメッセージは、WebSocket 経由で (エージェント設定に応じて) バイナリメッセージまたはテキストとして送信される HTTP メッセージです。これらの HTTP メッセージは、エージェントの REST 通信で使用されるものと同じです。

### [](#websocket-ハンドシェイク)WebSocket ハンドシェイク

ハンドシェイクは、WebSocket トランスポートに固有のプロセスです。スタートアップ時に、エージェントはコンソールに対応する (エージェント設定から取得される) WebSocket アドレスにハンドシェイク要求を送信します。この後、エージェントはハンドシェイク要求として認識できないすべての受信メッセージを無視します。ハンドシェイク要求として識別されるメッセージを受信すると、その応答が有効かどうかチェックされます。有効な場合は、エージェントはすべての受信メッセージへの応答を開始します。

#### [](#ハンドシェイク要求)ハンドシェイク要求

ハンドシェイク要求の例を次に示します。

POST handshake HTTP/1.1
Content-Type: application/json
Message-Id: ${messageId}
accept: application/json
Content-length: 1234

{
"agentVersion": "1.0.0",
"muleVersion": "${muleVersion}",
"uniqueId": "${uniqueId}"
}

#### [](#ハンドシェイク要求-2)ハンドシェイク要求

承認:

HTTP 200 OK
Message-Id: ${messageId}

未承認:

HTTP 401 UNAUTHORIZED
Message-Id: ${messageId}