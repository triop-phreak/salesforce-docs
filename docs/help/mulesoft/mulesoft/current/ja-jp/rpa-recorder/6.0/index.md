---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b758db808d24f550bb7c6c0e7fcc874a0758ab29e09c7d6025a77a88d7dcf50c
title: RPA Recorder の概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-recorder/6.0/index.md
canonical_url: https://docs.mulesoft.com/jp/rpa-recorder/6.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 57e9c1f812d0fbc1d1a6ed7a6c1d568c55182a4bf876c347dd4c085e00b0aeb0
description: MuleSoft Documentation Site
products:
  - RPA Recorder
release: "6.0"
latest: false
---
# RPA Recorder の概要

RPA Recorder は、ビジネスプロセスをレコーディングするための MuleSoft のツールです。

RPA Recorder では、次の操作を実行できます。

- マウスのクリック、システムや Web ブラウザーへのキーボード入力、使用したアプリケーションなどをレコーディングします。
- レコーディング中にコメントやいろいろな情報を追加します。
- マウスクリックごとに自動的に、または手動でスクリーンショットを取得します。

RPA Recorder は、設計フェーズで RPA Manager から直接起動することも、サーバーに接続されていない状態でスタンドアロンツールとして起動することもできます。

- RPA Manager から起動した場合、RPA Recorder はレコーディングされた BPMN プロセスモデルをドキュメントと一緒にサーバーに自動的にアップロードし、レコーディングの完了後に同じ情報でローカル PDF を作成します。
- サーバー接続なしで使用した場合、RPA Recorder は BPMN を作成してローカルに保存します。

どちらの場合でも、RPA Recorder はプロセスマイニングツールでの処理用に XES ファイルも作成します。