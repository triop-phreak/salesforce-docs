---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1c0ecaebdba2787d9e76d7d9683da0224559e9e5ab6c1d2e601223568823280b
title: Anypoint MQ の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mq/mq-configure.md
canonical_url: https://docs.mulesoft.com/jp/mq/mq-configure
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 79e740612cae1e54aea898c1ef7494288ec7043af9e8b164f5a7a02f1d1db51e
description: MuleSoft Documentation Site
products:
  - MQ
latest: true
---
# Anypoint MQ の設定

メッセージを送受信できるように Anypoint MQ キュー、エクスチェンジ、接続アプリケーションを設定します。

- [環境およびアクセス権限の設定](https://docs.mulesoft.com/jp/mq/mq-access-management)
    
    アクセス管理を使用して環境を作成し、組織の Anypoint Platform で Anypoint MQ 機能を管理するユーザーのロールを管理できます。
- [キューの設定と使用](https://docs.mulesoft.com/jp/mq/mq-queues)
    
    Anypoint Platform で、キュー、FIFO キュー、デッドレターキューを作成します。 キューからのメッセージの送信、受信、パージを行います。
- [メッセージエクスチェンジを使用した複数のキューへのメッセージの送信](https://docs.mulesoft.com/jp/mq/mq-exchanges)
    
    メッセージを複数の標準​[キュー](https://docs.mulesoft.com/jp/mq/mq-queues)​に同時に送信するには、これらのキューをメッセージエクスチェンジにバインドします。
    
    バインドに対する​_インテリジェントなメッセージルーティングルール_​を作成して、メッセージエクスチェンジにバインドされた特定のキューにメッセージを転送します。
- [接続アプリケーションの設定](https://docs.mulesoft.com/jp/mq/mq-connected-apps)
    
    接続アプリケーションを使用してユーザーログイン情報を共有することなく外部アプリケーションにアクセスできるようにすることで、これらのアプリケーションを Anypoint Platform と統合します。
- [クライアントアプリケーションの設定](https://docs.mulesoft.com/jp/mq/mq-client-apps)
    
    MQ 用 Anypoint Connector (Anypoint MQ Connector) バージョン 3.x 以前を使用する場合、キューからのパブリッシュおよびコンシュームに使用するログイン情報を生成します。
    
    MuleSoft では、クライアントアプリケーションではなく接続アプリケーションを使用してログイン情報を生成することをお勧めします。 詳細は、「[接続アプリケーションの設定](https://docs.mulesoft.com/jp/mq/mq-connected-apps)」を参照してください。