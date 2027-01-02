---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8733471c81d210436da6a9b1d44f3573a88aa140972a6076d0fa8cc6b519a7bf
title: Mule イベント
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.4/about-mule-event.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.4/about-mule-event
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5102ea85625879a253694acedfbeacd3d050acf22961a41d19cea7e60620991c
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.4"
latest: false
---
# Mule イベント

Mule イベントには、ランタイムによって処理されたコア情報が含まれます。イベントは、設定されたアプリケーションロジックに従って Mule アプリケーション内のコンポーネントを通過します。

Mule イベントは不変であるため、Mule イベントのインスタンスを変更するたびに新しいインスタンスが作成されます。

Mule イベントは次のオブジェクトで構成されます。

- Mule メッセージ: メッセージペイロードとその関連属性が含まれる。
- 変数: フローで使用する Mule イベントのメタデータ。

![mule concepts d46f9](/mulesoft/current/ja-jp/mule-runtime/4.4/_images/mule-concepts-d46f9.png)

Mule イベントソース (以前は「メッセージソース」と呼ばれていた) は、Mule イベントの生成をトリガーし、そのイベントをフローにディスパッチします。イベントソースの例としては、Scheduler などのトリガーや HTTP Listener などのリスナー、On New コンポーネントや Updated File コンポーネントなどがあります。

![about mule event 2724e](/mulesoft/current/ja-jp/mule-runtime/4.4/_images/about-mule-event-2724e.png)

1. トリガーがイベントソースに到達します。
2. イベントソースにより Mule イベントが生成されます。
3. Mule イベントがフローのコンポーネントを順番に通過します。
4. 定義済みの方法で、各コンポーネントが Mule イベントとやりとりします。

場合によっては、イベントソースで問題が発生したときに、コンポーネントで Mule イベントが生成されないことがあります。たとえば、HTTP リスナー設定のパスが無効または不正な場合、Mule イベントは作成されません。コネクタでは、ERROR、WARN、または INFO メッセージでこのような問題が記録されます。

## [](#関連情報)関連情報

- [Mule メッセージ構造](https://docs.mulesoft.com/jp/mule-runtime/4.4/about-mule-message)
- [定義済み変数](https://docs.mulesoft.com/dataweave/latest/dataweave-variables-context)
- [Mule イベントの変数](https://docs.mulesoft.com/jp/mule-runtime/4.4/about-mule-variables)
- [ログおよびデバッグ](https://docs.mulesoft.com/jp/mule-runtime/4.4/logging-and-debugging)
- [Mule エラー](https://docs.mulesoft.com/jp/mule-runtime/4.4/mule-error-concept)