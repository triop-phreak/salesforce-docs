---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e4dcab63de32bdb542129883617f00a906411845f690ce107f1f0021e9fbbb5f
title: RPA Recorder の概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-recorder/6.5/index.md
canonical_url: https://docs.mulesoft.com/jp/rpa-recorder/6.5/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: eec307a06ffda9aeda1204869f2982871fb61354e292c7a4d114b8ab0113c24e
description: MuleSoft Documentation Site
products:
  - RPA Recorder
release: "6.5"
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

- [ハードウェアおよびソフトウェアの要件](https://docs.mulesoft.com/jp/rpa-recorder/6.5/hardware-software-requirements)