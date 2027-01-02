---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 10cc55ad694fc447c18ce13963ff3b375163ed2f8a4b93a532890d737728b410
title: RPA Recorder の概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-recorder/6.2/index.md
canonical_url: https://docs.mulesoft.com/jp/rpa-recorder/6.2/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6b9ac34f8834692205656e975cddb0e94f67ede7abb18e49ef91fd08e81ca15f
description: MuleSoft Documentation Site
products:
  - RPA Recorder
release: "6.2"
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

- [ハードウェアおよびソフトウェアの要件](https://docs.mulesoft.com/jp/rpa-recorder/6.2/hardware-software-requirements)