---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2d205cac4ff836704800f32b8a22b22b33f5442eb7debeb583e77c130769096e
title: クラスターでのアグリゲーターの使用
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/aggregators-module/latest/aggregators-cluster.md
canonical_url: https://docs.mulesoft.com/jp/aggregators-module/latest/aggregators-cluster
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0667d34b03d7b9cce7c52eb0fa364e830aa99801a470c99fc091cb81b784176f
description: MuleSoft Documentation Site
products:
  - Aggregators Module
release: "1.1"
latest: true
---
# クラスターでのアグリゲーターの使用

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">CloudHub ではクラスタリングを使用できないため、アグリゲーターは複数のワーカーおよび永続的なオブジェクトストアでは機能しません。</td></tr></tbody></table>

Aggregators Module は、クラスターの標準環境で動作します。ただし、予期しない動作を回避するため、以下の点を考慮してください。

非同期集約が定義されている場合、最初の要素が到着したときに、その要素はクラスターのプライマリノードでスケジュールされます。新しい値はクラスターのどのノードにも到着する可能性があるため、通知してプライマリノードでその集約をスケジュールさせる方法が必要です。そのために、プライマリノードの別のタスクは、新しい集約をスケジュールする必要があるかどうかを定期的に判断します。これは、新しい集約スケジュールをチェックする間隔が集約の実際のタイムアウトよりもはるかに長い場合に問題になる可能性があります。この理由は、集約がスケジュールされる前に終了したり、時間の計算でエラーが発生する可能性があるためです。

この問題を回避するため、スケジュールする新しい集約があるかどうかをプライマリノードがチェックする頻度を設定します。次のいずれかを使用してこの値を定義します。

- グローバル設定プロパティ ​`mule.aggregatorsSchedulingPeriod`​ (ミリ秒)
- システムプロパティ ​`-M-Dmule.aggregatorsSchedulingPeriod`

グローバルプロパティまたはシステムプロパティの設定方法についての詳細は、​[「プロパティの設定」](https://docs.mulesoft.com/mule-runtime/latest/configuring-properties)​を参照してください。

## [](#関連情報)関連情報

- [Aggregators Module リファレンス](https://docs.mulesoft.com/jp/aggregators-module/latest/aggregators-module-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)