---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 44357ac4d1d5565628e06126a2686cb92e0d44ce5e14f607c4b9e5204e82fc08
title: Agentforce Connector 1.1 のエージェント操作の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/agentforce-connector/1.1/configuring-agent-operations.md
canonical_url: https://docs.mulesoft.com/jp/agentforce-connector/1.1/configuring-agent-operations
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0e27d3303ceed5ca5002ddc9841f29319e2434d77e7887ab3a8f5f21d4953f3a
description: MuleSoft Documentation Site
products:
  - Agentforce Connector
release: "1.1"
latest: true
---
# Agentforce Connector 1.1 のエージェント操作の設定

## [](#start-agent)Start Agent Conversation 操作を設定する

**Start agent conversation**​ 操作は、アプリケーションとエージェント間の接続を確立します。これは、外部アプリケーションが AI エージェントと対話できるようにするための最初のステップです。

Unresolved include directive in modules/ROOT/pages/configuring-agent-operations.adoc - include::connectors::partial$t-configure-operations.adoc\[\] \* **Display Name (表示名)**

\+ 操作の表示名。 \* **Connector Configuration (コネクタ設定)**

\+ コネクタに関連付けられた設定を選択します。 \* **Agent list (エージェントリスト)**

\+ 呼び出すエージェントを選択します。このリストには、組織内で現在アクティブなエージェントのみが表示されます。コネクタは、​`active`​ 状態ではないエージェントを除外します。

### [](#出力)出力

この操作は、アプリケーションとエージェント間のインタラクションのセッション ID を返します。セッション ID は、​**Continue agent conversation**​ 操作の入力として使用されます。

## [](#continue-agent)Continue Agent Conversation 操作を設定する

**Continue agent conversation**​ 操作により、MuleSoft アプリケーションからエージェントへのメッセージが表示されます。エージェントは会話のコンテキストを維持し、ユーザーの入力に応じて適切な応答 (またはアクション) を提供します。

Unresolved include directive in modules/ROOT/pages/configuring-agent-operations.adoc - include::connectors::partial$t-configure-operations.adoc\[\] \* **Display Name (表示名)**

\+ 操作の表示名。 \* **Connector Configuration (コネクタ設定)**

\+ コネクタに関連付けられた設定を選択します。 \* **Message (メッセージ)**

\+ エージェントがさまざまなユースケースを決定できるように、プレーンテキストの指示を入力します。 \* **Session ID (セッション ID)**

\+ **Start agent conversation**​ 操作で返されたセッション ID を入力します。これは、​**\[Message (メッセージ)\]**​ 項目で定義されたプロンプトをエージェントに送信するために必要です。

## [](#end-agent)End Agent Conversation 操作を設定する

**End agent conversation**​ 操作を使用して、エージェントが応答した後にセッションを閉じます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">非アクティブ状態が 3 日間続くと、セッションは自動的に終了します。</td></tr></tbody></table>

Unresolved include directive in modules/ROOT/pages/configuring-agent-operations.adoc - include::connectors::partial$t-configure-operations.adoc\[\] \* **Display Name (表示名)**

\+ 操作の表示名。 \* **Connector Configuration (コネクタ設定)**

\+ コネクタに関連付けられた設定を選択します。 \* **Session ID (セッション ID)**

\+ **Start agent conversation**​ 操作で返されたセッション ID を入力します。

## [](#関連情報)関連情報

- [Using Anypoint Code Builder to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-acb)
- [Studio を使用したコネクタの設定](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)
- [Agentforce Connector リファレンス](https://docs.mulesoft.com/jp/agentforce-connector/1.1/agentforce-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)