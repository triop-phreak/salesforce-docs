---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 39143f035e8f8cfdd7e0f153bfc9515fa3dd98fda0e6c0aae63521a22fe14de8
title: RPA Recorder の概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-recorder/6.3/index.md
canonical_url: https://docs.mulesoft.com/jp/rpa-recorder/6.3/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 68ec973a7e498bb0182380af93d00b43b27654b7b6c2df993a47fd2ed55aef84
description: MuleSoft Documentation Site
products:
  - RPA Recorder
release: "6.3"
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

## [](#関連情報)関連情報

- [ハードウェアおよびソフトウェアの要件](https://docs.mulesoft.com/jp/rpa-recorder/6.3/hardware-software-requirements)