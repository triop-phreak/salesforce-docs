---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8cfe85d822dbad2a814474ce59fc2d90fe1e34f4a8f9a6e24df425e484079634
title: Mule イベント
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.9/about-mule-event.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.9/about-mule-event
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5ecb1258419d8c615e2dca7200a990865fe675c4efd44da38a4e37e642e53ed3
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.9"
latest: false
---
# Mule イベント

Mule イベントには、ランタイムによって処理されたコア情報が含まれます。イベントは、設定されたアプリケーションロジックに従って Mule アプリケーション内のコンポーネントを通過します。

Mule イベントは不変であるため、Mule イベントのインスタンスを変更するたびに新しいインスタンスが作成されます。

Mule イベントは次のオブジェクトで構成されます。

- Mule メッセージ: メッセージペイロードとその関連属性が含まれる。
- 変数: フローで使用する Mule イベントのメタデータ。

![メッセージ、属性、ペイロード、変数が含まれる Mule イベント](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mule-concepts-d46f9.png)

Mule イベントソース (以前は「メッセージソース」と呼ばれていた) は、Mule イベントの生成をトリガーし、そのイベントをフローにディスパッチします。イベントソースの例としては、Scheduler などのトリガーや HTTP Listener などのリスナー、On New コンポーネントや Updated File コンポーネントなどがあります。

![Mule イベントソースシーケンス](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/about-mule-event-2724e.png)

1. トリガーがイベントソースに到達します。
2. イベントソースにより Mule イベントが生成されます。
3. Mule イベントがフローのコンポーネントを順番に通過します。
4. 定義済みの方法で、各コンポーネントが Mule イベントとやりとりします。

場合によっては、イベントソースで問題が発生したときに、コンポーネントで Mule イベントが生成されないことがあります。たとえば、HTTP リスナー設定のパスが無効または不正な場合、Mule イベントは作成されません。コネクタでは、ERROR、WARN、または INFO メッセージでこのような問題が記録されます。

## [](#関連情報)関連情報

- [Mule メッセージ構造](https://docs.mulesoft.com/jp/mule-runtime/4.9/about-mule-message)
- [定義済み変数](https://docs.mulesoft.com/dataweave/latest/dataweave-variables-context)
- [Mule イベントの変数](https://docs.mulesoft.com/jp/mule-runtime/4.9/about-mule-variables)
- [ログおよびデバッグ](https://docs.mulesoft.com/jp/mule-runtime/4.9/logging-and-debugging)
- [Mule エラー](https://docs.mulesoft.com/jp/mule-runtime/4.9/mule-error-concept)