---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7b5770757f22301a3b40bc4519a808ff355c34fcf9e4c42ceaff33bfcd388727
title: RPA Recorder の概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-recorder/6.1/index.md
canonical_url: https://docs.mulesoft.com/jp/rpa-recorder/6.1/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4d93b4881ebb8cff17644473c97247ea04f42aa3ba2d59d981136c276d265380
description: MuleSoft Documentation Site
products:
  - RPA Recorder
release: "6.1"
latest: false
---
# RPA Recorder の概要

RPA Recorder を使用して、ビジネスプロセスをレコーディングします。

RPA Recorder では、次の操作を実行できます。

- マウスのクリック、システムや Web ブラウザーへのキーボード入力、使用したアプリケーションなどをレコーディングします。
- レコーディング中にコメントやいろいろな情報を追加します。
- マウスクリックごとに自動的に、または手動でスクリーンショットを取得します。

RPA Recorder は、設計フェーズで RPA Manager から直接起動することも、サーバーに接続されていない状態でスタンドアロンツールとして起動することもできます。

- RPA Manager から起動した場合、RPA Recorder はレコーディングされた BPMN プロセスモデルをドキュメントと一緒にサーバーに自動的にアップロードし、レコーディングの完了後に同じ情報でローカル PDF を作成します。
- サーバー接続なしで使用した場合、RPA Recorder は BPMN を作成してローカルに保存します。

どちらの場合でも、RPA Recorder はプロセスマイニングツールでの処理用に XES ファイルも作成します。