---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e2d05a9e7299500db9d54bc4026c0f76ef8c79872dd6fdd7a5c50eec008185e8
title: Mule イベント
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.3/about-mule-event.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.3/about-mule-event
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5307a423b8e23393b26b40b3356844e922127ec02c151ffa912d164c0e5911c1
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.3"
latest: false
---
# Mule イベント

Mule イベントには、ランタイムによって処理されたコア情報が含まれます。イベントは、設定されたアプリケーションロジックに従って Mule アプリケーション内のコンポーネントを通過します。

Mule イベントは不変であるため、Mule イベントのインスタンスを変更するたびに新しいインスタンスが作成されます。

Mule イベントは次のオブジェクトで構成されます。

- Mule メッセージ: メッセージペイロードとその関連属性が含まれる。
- 変数: フローで使用する Mule イベントのメタデータ。

![mule concepts d46f9](/mulesoft/current/ja-jp/mule-runtime/4.3/_images/mule-concepts-d46f9.png)

Scheduler、HTTP Listener、または On New や Updated File コンポーネントなどのメッセージソースは、Mule イベントの生成をトリガーし、そのイベントをフローにディスパッチします。

![about mule event 2724e](/mulesoft/current/ja-jp/mule-runtime/4.3/_images/about-mule-event-2724e.png)

1. トリガーがイベントソースに到達します。
2. イベントソースにより Mule イベントが生成されます。
3. Mule イベントがフローのコンポーネントを順番に通過します。
4. 定義済みの方法で、各コンポーネントが Mule イベントとやりとりします。

場合によっては、メッセージソースで問題が発生したときに、コンポーネントで Mule イベントが生成されないことがあります。たとえば、HTTP リスナー設定のパスが無効または不正な場合、Mule イベントは作成されません。コネクタでは、ERROR、WARN、または INFO メッセージでこのような問題が記録されます。

## [](#関連情報)関連情報

- [Mule メッセージ構造](https://docs.mulesoft.com/jp/mule-runtime/4.3/about-mule-message)
- [定義済み変数](https://docs.mulesoft.com/jp/dataweave/2.3/dataweave-variables-context)
- [Mule イベントの変数](https://docs.mulesoft.com/jp/mule-runtime/4.3/about-mule-variables)
- [ログおよびデバッグ](https://docs.mulesoft.com/jp/mule-runtime/4.3/logging-and-debugging)
- [Mule エラー](https://docs.mulesoft.com/jp/mule-runtime/4.3/mule-error-concept)