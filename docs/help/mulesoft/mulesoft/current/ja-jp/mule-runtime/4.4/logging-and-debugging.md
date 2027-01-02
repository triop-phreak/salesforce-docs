---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cbac984405c688d611495968ae625e94e418989b9b980406fd389c7a982f6978
title: ログおよびデバッグ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.4/logging-and-debugging.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.4/logging-and-debugging
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dbc015b5808b1a104ac538572fed40072329696a7c28f12f866b96161ff39bad
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.4"
latest: false
---
# ログおよびデバッグ

MuleSoft は、Mule アプリケーション用のさまざまなログオプションとデバッグオプションを提供します。

アプリケーションログとランタイムログは、アプリケーションと Mule サーバーの監視とトラブルシューティングに役立ちます。詳細は、​[「ログの設定」](https://docs.mulesoft.com/jp/mule-runtime/4.4/logging-in-mule)​を参照してください。

コネクタやモジュールで​[冗長ログを有効化](https://docs.mulesoft.com/jp/mule-runtime/4.4/enable-verbose-logging)​することで、デバッグレベルの情報をログに記録できます。

Logger コンポーネントでは、エラーメッセージ、状況通知、ペイロードなどの重要な情報をログに記録するというやり方で、Mule アプリケーションを監視し、デバッグすることもできます。Logger はフローの任意の場所に追加でき、各自が指定した文字列、記述した DataWeave 式の出力、文字列と式の組み合わせをログに記録するように設定できます。詳細は、コアコンポーネントのドキュメントの​[「Logger コンポーネント」](https://docs.mulesoft.com/jp/mule-runtime/4.4/logger-component-reference)​を参照してください。

Mule スタック追跡の表示を制御するには、コマンドライン引数を使用するか、Anypoint Studio でプロパティを設定することができます。詳細は、​[「Mule スタック追跡の設定」](https://docs.mulesoft.com/jp/mule-runtime/4.4/configuring-mule-stacktraces)​を参照してください。

Anypoint Studio で Mule アプリケーションのトラブルシューティングを行うには、​[Studio ビジュアルデバッガー](https://docs.mulesoft.com/studio/visual-debugger-concept)​を使用できます。これを使用すると、ブレークポイントを設定して実行を停止し、イベントを確認できます。Studio 外で Mule アプリケーションを作成する場合は、MUnit を使用してアプリケーションをテストするか、リモートデバッグをアクティブ化することができます。詳細は、​[「Studio 外でのデバッグ」](https://docs.mulesoft.com/jp/mule-runtime/4.4/debugging-outside-studio)​を参照してください。

Mule アプリケーションを CloudHub で実行している場合は、​[「ログデータの表示」](https://docs.mulesoft.com/cloudhub/viewing-log-data)​を参照して、ログデータと永続性についての詳細を確認してください。