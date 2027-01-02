---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c653b183bc18adc1a56f2a46d6d8545eb13b918824c29921181c774acff0cc97
title: パフォーマンスとデータ収集の管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/visualizer/manage-performance.md
canonical_url: https://docs.mulesoft.com/jp/visualizer/manage-performance
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d3cc093b1eef134d3864592d80509202f43146faf2a7938053125027e4ad14fe
description: MuleSoft Documentation Site
products:
  - API Visualizer
latest: true
---
# パフォーマンスとデータ収集の管理

Anypoint Visualizer は、実行中のアプリケーション、API、およびプロキシからランタイム情報を収集し、そのすべての連動関係を検出します。収集された情報には、着信要求の IP アドレスと URL (パラメーターなし)、および発信要求の URL (パラメーターなし) と一部のヘッダー値が含まれます。この情報は、データベースに暗号化されて保存されます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">メタデータ</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">node_info</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ノードに関する一般情報。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">org_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ノードがデプロイされている組織。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ip</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ノードの IP アドレス。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">type</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ノードが API か Mule アプリケーションかを特定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">deployment_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションまたは API のハッシュを指定する内部 ID。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">app_name</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションの名前。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">url</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションの完全修飾ドメイン名。</p></td>
</tr>
</tbody>
</table>

Anypoint Visualizer でメタデータを収集するために使用されるエージェントは、パフォーマンスに影響する可能性があります。

## [](#cloudhub-のパフォーマンスへの潜在的な影響の軽減)CloudHub のパフォーマンスへの潜在的な影響の軽減

CloudHub で実行されるアプリケーションのパフォーマンスへの潜在的な影響を軽減するには、データ収集と Anypoint Monitoring エージェントを無効にします。

### [](#cloudhub-でのデータ収集の無効化)CloudHub でのデータ収集の無効化

次の Mule バージョンを使用している場合は、アプリケーションプロパティを設定することでデータ収集を無効化できます。

- 2019 年 3 月 22 日より前にリリースされた Mule バージョン 4
- 2019 年 4 月 5 日より前にリリースされた Mule バージョン 3.9
    
    1. アプリケーションプロパティ ​`anypoint.platform.config.visualizer.agent.enabled=false`​ を設定します。
    2. アプリケーションを再デプロイします。

### [](#cloudhub-での-anypoint-monitoring-エージェントの無効化)CloudHub での Anypoint Monitoring エージェントの無効化

次の Mule バージョンを使用している場合は、Anypoint Monitoring エージェントを無効化できます。

- 2019 年 3 月 22 日以降にリリースされた Mule バージョン 4
- 2019 年 4 月 5 日以降にリリースされた Mule バージョン 3.9
- 2019 年 8 月 14 日以降にリリースされた Mule バージョン 3.8.7
    
    1. Anypoint Monitoring ユーザー権限を持つアカウントを使用して Anypoint Platform にログインします。
    2. ナビゲーションバーまたは Anypoint Platform のメイン画面で ​**\[Visualizer\]**​ をクリックします。
    3. **\[Settings (設定)\]**​ をクリックします。
    4. **\[CloudHub\]**​ を選択します。
    5. **\[Environment (環境)\]**​ ドロップダウンリストから、環境を選択します。
    6. **\[List of resources in <Environment Name> (<環境名> のリソースのリスト)\]**​ で、メトリクスを表示するアプリケーションを検索します。
    7. アプリケーションの横にある ​**\[Disable & Apply (無効化 & 適用)\]**​ をクリックして、アプリケーションの監視を無効にします。

## [](#スタンドアロン-mule-のパフォーマンスへの潜在的な影響の軽減)スタンドアロン Mule のパフォーマンスへの潜在的な影響の軽減

Anypoint Visualizer では、スタンドアロン Mule デプロイメントと連携するために追加のヘッダー挿入が必要です。

追加のヘッダー挿入を無効化するには、次のプロパティを設定します。

anypoint.platform.config.analytics.agent.header\_injection.disabled=true

また、スタンドアロン Mule インスタンスで実行されるアプリケーションのパフォーマンスへの潜在的な影響を軽減するため、次のいずれかを実行できます。

- Anypoint Monitoring エージェントがインストールされていないサーバーにアプリケーションをデプロイする。
- 特定のサーバーのデータ収集を無効にする。 サーバーと、そのサーバーにデプロイされたすべてのアプリケーションのデータ収集を無効にするには、アプリケーションレベルではなくサーバーレベルで次のプロパティを設定します。
    
    anypoint.platform.config.analytics.agent.disabled=true

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">これにより、サーバーのアプリケーションの監視も無効になります。</td></tr></tbody></table>

## [](#runtime-fabric-のパフォーマンスへの潜在的な影響の軽減)Runtime Fabric のパフォーマンスへの潜在的な影響の軽減

Anypoint Visualizer では、Runtime Fabric デプロイメントと連携するために追加のヘッダー挿入が必要です。

追加のヘッダー挿入を無効化するには、次のプロパティを設定します。

anypoint.platform.config.analytics.agent.header\_injection.disabled=true