---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 94210d8ad8cb983aeda302a24b153142b84e17c00c286125bac536bb3c8d2a74
title: ビジネスイベント
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.5/business-events.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.5/business-events
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 87877fdef09dc3c2511c15c9a46610e12a68bb3f6f8567b3256d17c8865c16cc
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.5"
latest: false
---
# ビジネスイベント

Mule アプリケーションは、​_ビジネストランザクション_​を処理するフローおよびメッセージプロセッサーに関する​_ビジネスイベント情報_​ (トランザクションの実行時間、エラー、成功または失敗の結果、メッセージペイロード情報など) を収集します。

- イベントはメッセージプロセッサーとコネクタにマップされるものであり、トランザクションの低レベルの詳細です。イベントは一括処理ではサポートされません。
- トランザクションは関連するイベントの論理的なグループ化であり、通常はフローレベルでシステムのビジネス面での視点に対応しています。

## [](#ビジネスイベント種別)ビジネスイベント種別

_デフォルトイベント_​と​_カスタムイベント_​の 2 つの種別のビジネスイベントを追跡できます。

デフォルトイベント追跡は、すべてのコネクタと一部のメッセージプロセッサーでサポートされています。これらの要素のデフォルトイベントを有効にすると、実行時に高度なデバッグを実施できます。デフォルトイベント追跡は、フローレベルまたはメッセージプロセッサーレベルで有効にできます。  
設定の詳細は、​[「デフォルトイベント追跡の設定」](https://docs.mulesoft.com/jp/mule-runtime/4.5/business-events-in-components)​を参照してください。

カスタムイベント追跡は、Custom Business Event コンポーネントでサポートされています。カスタムイベントは常に追跡されるため、ビジネスに関連する、フローの高レベルのアクティビティを監視できます。  
設定の詳細は、​[「Custom Business Event コンポーネント」](https://docs.mulesoft.com/jp/mule-runtime/4.5/business-events-custom)​を参照してください。

## [](#ビジネスイベントの監視)ビジネスイベントの監視

Runtime Manager のインサイトを有効にして、ビジネスイベントを実行時に監視できます。これらのイベントは、失敗の根本原因を分析したり、パフォーマンスのボトルネックを特定したり、会社の手続きに準拠しているかどうかをテストしたりするのに役立ちます。

特定のデフォルトイベントは、インサイトを有効にすると自動的に追跡されますが、他のイベントを追跡するには、アプリケーションでイベントを有効にする必要があります。

詳細は、​[インサイト](https://docs.mulesoft.com/jp/runtime-manager/insight)​のドキュメントを参照してください。

## [](#ビジネスイベントのベストプラクティス)ビジネスイベントのベストプラクティス

ビジネスイベント追跡を設定する場合は、以下の推奨事項を考慮してください。

- 特定の値のあるプロセスの場合にのみデフォルトイベントを有効にする。不要な情報を除外するには、ビジネストランザクション内のどのフェーズを追跡する必要があるかを決定し、そのフェーズに対してのみ追跡を有効にします。
- カスタムイベントを使用して、プロセスの重要指標 (注文合計金額や追跡番号など) を追跡し、フローの高レベルのビジネスアクティビティを明らかにする。
- トランザクションの有用な情報 (注文番号、従業員 ID 番号、出荷追跡番号など) が表示されるように、トランザクション ID をカスタマイズする。  
    これによって実行時に分析とデバッグが容易になり、より直感的に行えるようになります。

## [](#関連情報)関連情報

- [Mule イベント](https://docs.mulesoft.com/jp/mule-runtime/4.5/about-mule-event)
- [トランザクションの管理](https://docs.mulesoft.com/jp/mule-runtime/4.5/transaction-management)
- [デフォルトイベント追跡の設定](https://docs.mulesoft.com/jp/mule-runtime/4.5/business-events-in-components)
- [Custom Business Event コンポーネント](https://docs.mulesoft.com/jp/mule-runtime/4.5/business-events-custom)