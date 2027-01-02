---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c50274005d1af49ab8484fbe0e8726086c91f443c1db462a4cdf8923245e55af
title: キューへのプロセスセッションの追加
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/processmonitoring-queue.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/processmonitoring-queue
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a26626c88108a29ce0a0a9af28a0b523f49996dc8b87fcd67024105b27453c4d
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# キューへのプロセスセッションの追加

利用できるセッション数より多くのプロセス設定がデプロイされた場合、RPA Manager はプロセスを実行する順序を決定する必要があります。

プロセス設定に 1 から 200 までの数値を割り当てて優先度を設定します。数値が小さいほど優先度が高くなります。

RPA Manager は、デプロイされた設定を開始と同時にセッションキューに挿入します。

テスト設定と呼び出し可能な実行設定には、自動的に最も高い優先度が割り当てられます。

プロセスは次の順序で実行されます。

1. 呼び出し可能なプロセス設定
2. テスト設定
3. 本番設定 (割り当てられている数値の昇順)

複数の設定に同じ優先度が割り当てられている場合は、先にデプロイされたほうから実行されます。

## [](#キューを表示する)キューを表示する

**\[セッションキュー\]**​ ビューには、現在処理中のプロセス、待機中のプロセス、今後実行されるプロセスが表示されます。

1. **Process Monitoring**​ モジュールの ​**\[セッションキュー\]**​ ビューを開きます。
2. 今後のプロセスを表示する期間を選択して、​**\[適用\]**​ をクリックします。

## [](#関連情報)関連情報

- [自動化のデプロイ](https://docs.mulesoft.com/jp/rpa-manager/processautomation-deploy)
- [プロセス監視](https://docs.mulesoft.com/jp/rpa-manager/processmonitoring-overview)
- [プロセスストリーミング](https://docs.mulesoft.com/jp/rpa-manager/processmonitoring-stream)