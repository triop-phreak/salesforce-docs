---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ae9225eedf2020d5357210eb373c4a737303800d6994edc26d11c2d322127843
title: スタンドアロン Mule のセットアップ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/visualizer/standalone-mule-setup.md
canonical_url: https://docs.mulesoft.com/jp/visualizer/standalone-mule-setup
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fff737e82bf769d3de10b58d6fa904c387c909fe33163f7698da30718dfe7f88
description: MuleSoft Documentation Site
products:
  - API Visualizer
latest: true
---
# スタンドアロン Mule のセットアップ

## [](#サポートされているスタンドアロン-mule-バージョンの確認)サポートされているスタンドアロン Mule バージョンの確認

Anypoint Visualizer は、スタンドアロン Mule デプロイメントで次の Mule バージョンをサポートしています。

- Mule バージョン 3.8.7
- Mule バージョン 3.9.x
- Mule バージョン 4.1.x
- Mule バージョン 4.2.x
- Mule バージョン 4.3.x
- Mule バージョン 4.4.x

## [](#エージェントのインストール)エージェントのインストール

スタンドアロン Mule デプロイメントの Anypoint Visualizer をサポートするには、​[Anypoint Monitoring エージェント](https://docs.mulesoft.com/jp/monitoring/am-installing)​をインストールします。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Anypoint Visualizer がポリシー視覚化に表示する API とポリシーは、エージェントを更新することで提供されます。そのため、Anypoint Visualizer は、デプロイメントで 2019 年 12 月 19 日以降にリリースされたエージェントが使用されている場合にのみポリシーを表示します。</td></tr></tbody></table>

## [](#ヘッダー挿入の有効化)ヘッダー挿入の有効化

Anypoint Visualizer では、スタンドアロン Mule デプロイメントで正しい接続を表示できるように、ヘッダー挿入が必要です。 ただし、パフォーマンスへの潜在的な影響を考慮して、2020 年 4 月 6 日より前にリリースされた Anypoint Monitoring エージェントを使用している Mule バージョン 4.x では、ヘッダー挿入はデフォルトでは無効化されています。アプリケーションレベルではなくサーバーレベルでヘッダー挿入を有効にする必要があります。 これは、サーバーで実行されているすべてのアプリケーションに影響します。

1. スタンドアロン Mule にデプロイされたアプリケーションでヘッダー挿入を有効化するには、​**Runtime Manager**​ の左側のメニューで ​**\[Server (サーバー)\]**​ をクリックします。
2. ヘッダー挿入を有効にするサーバーを選択してから ​**\[Manage Server (サーバーを管理)\]**​ をクリックします。
3. \[Properties (プロパティ)\] をクリックして、サーバーで次のプロパティを設定します。 ​`anypoint.platform.config.analytics.agent.header_injection.disabled=false` このプロパティはデフォルトで無効化されているため、ヘッダー挿入を有効にするには、例のようにプロパティを ​`false`​ に設定する必要があります。

また、Mule 4 アプリケーションでは、バージョン 1.5.12 以降の HTTP Connector を使用する必要があります。

### [](#パフォーマンスとデータ収集の管理)パフォーマンスとデータ収集の管理

Anypoint Visualizer でメタデータを収集するために使用されるエージェントは、パフォーマンスに影響することがあります。

データ収集とパフォーマンスの詳細は、​[「パフォーマンスとデータ収集の管理」](https://docs.mulesoft.com/visualizer/manage-performance)​を参照してください。