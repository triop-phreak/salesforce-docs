---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: eb0fb2d3f7e1c59947630d2803742e89fef4a9d9cc37d9daccd25ea6ce14e03e
title: Salesforce Hyperforce
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/hyperforce/index.md
canonical_url: https://docs.mulesoft.com/jp/hyperforce/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b9cd12c52651546e866aa5f97a0afe8fbd770f8d9c06a004985747a153514498
description: MuleSoft Documentation Site
products:
  - Hyperforce Infrastructure
latest: true
---
# Salesforce Hyperforce

Salesforce Hyperforce (Hyperforce) は、MuleSoft アプリケーションのデプロイメントをサポートするように設計された安全で拡張性の高い最新のインフラストラクチャです。Hyperforce では、Mule アプリケーションを世界各地に迅速かつ確実に提供できるため、選択肢が増え、データレジデンシーをより詳細に制御できます。Mule アプリケーションは、コンプライアンス、拡張性、セキュリティ、俊敏性、プライバシーに対応する拡張標準のインテグレーションによる利点を得られます。

Hyperforce では、グローバルに分散された信頼性の高いプラットフォームを使用することで、インテグレーションや API の最適なパフォーマンスと信頼性を確保できます。

主要な利点:

- データレジデンシー  
    データレジデンシーとコンプライアンスの制御を維持しながら、グローバルにユーザーにサービスを提供できます。
- 拡張性  
    より柔軟で持続可能な方法でビジネスの成長と拡大を実現できます。
- セキュリティ  
    最小権限制御とゼロトラスト原則に従い、保管時と送信時の両方でデータが暗号化されます。
- 俊敏性  
    リリースやメンテナンスのダウンタイムを最小限に抑えることができます。また、これにより、開発環境とテスト環境の迅速化や AWS との広範な相互運用性が実現するため、ワークフローが合理化されます。
- プライバシー  
    プライバシー標準が提供され、ユーザーデータの制御と透明性を確保できます。

## [](#hyperforce-でサポートされている機能)Hyperforce でサポートされている機能

次の表は、Hyperforce での Anypoint Platform 機能のサポート状況を示しています。

- 使用可能: 現在 Hyperforce で使用できる機能。
- 予定あり: Hyperforce に今後リリースされる予定の機能。
- 予定なし: 現在リリースされる予定がない、または Hyperforce でサポートされていない機能。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">コンポーネント</th>
<th class="tableblock halign-left valign-top">機能の説明</th>
<th class="tableblock halign-left valign-top">US クラウド</th>
<th class="tableblock halign-left valign-top">EU クラウド</th>
<th class="tableblock halign-left valign-top">カナダクラウド</th>
<th class="tableblock halign-left valign-top">日本クラウド</th>
<th class="tableblock halign-left valign-top">注意事項</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/access-management/" class="xref page">アクセス管理</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ほかのすべての機能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">監査ログ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="3"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/api-manager/latest/latest-overview-concept" class="xref page">Anypoint API Manager</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Manager 1.x</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top" rowspan="3"><p class="tableblock">詳細は、​<a href="https://docs.mulesoft.com/jp/api-manager/latest/latest-overview-concept#APIM-hyperforce" class="xref page">「API Manager Features by Control Plane (コントロールプレーンごとの API Manager 機能)」</a>​、​<a href="https://docs.mulesoft.com/jp/api-manager/latest/analytics-landing-page" class="xref page">「Mule API Analytics」</a>​、​<a href="https://docs.mulesoft.com/jp/api-manager/latest/using-api-alerts" class="xref page">「アラートの概念の確認」</a>​を参照してください。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Manager 2.x</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Service Mesh</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/anypoint-code-builder/" class="xref page">Anypoint Code Builder</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">詳細は、​<a href="https://docs.mulesoft.com/anypoint-code-builder/#us-eu-clouds" class="xref page">「Anypoint Code Builder Cloud Hosts (Anypoint Code Builder クラウドホスト)」</a>​を参照してください。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="3"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/exchange/" class="xref page">Anypoint Exchange</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ほかのすべての機能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top" rowspan="3"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon CloudFront</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用量とエンゲージメントのメトリクス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Integration Advanced</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="7"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/monitoring/" class="xref page">Anypoint Monitoring</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラート</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top" rowspan="7"><p class="tableblock">詳細は、​<a href="https://docs.mulesoft.com/jp/monitoring/#features" class="xref page">「コントロールプレーンごとの監視機能」</a>​を参照してください。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">カスタムメトリクス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">組み込みダッシュボード (インサイトではない)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Insights</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API 機能監視</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ログ管理/ログ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">テレメトリーエクスポート</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="18"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/mq/" class="xref page">Anypoint MQ</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ほかのすべての機能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top" rowspan="18"><p class="tableblock">詳細は、​<a href="https://docs.mulesoft.com/jp/mq/#mq-features-control-plane" class="xref page">「Anypoint MQ Features by Control Plane (コントロールプレーンごとの Anypoint MQ 機能)」</a>​を参照してください</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint MQ Admin API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint MQ Broker API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint MQ Connector 4.x 以前</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint MQ Connector バージョン 4.x 以降</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint MQ Stats API (Anypoint MQ Stats のみ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint MQ Stats API (使用量メトリクス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クライアントアプリケーション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 1.0 デプロイメント</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続アプリケーション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クロスリージョンフェールオーバー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">暗号化されたキュー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FIFO Exchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージエクスチェンジ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージルーティング</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">暗号化されていないキュー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用量チャート (アクセス管理)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用状況レポート (使用状況)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/api-manager/latest/analytics-landing-page" class="xref page">Anypoint Mule API Analytics</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">REST API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/partner-manager/latest/" class="xref page">Anypoint Partner Manager</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/runtime-manager/" class="xref page">Anypoint Runtime Manager</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ほかのすべての機能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">インサイト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/anypoint-security/index-secrets-manager" class="xref page">Anypoint Security シークレットマネージャー</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/studio/" class="xref page">Anypoint Studio</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/visualizer/" class="xref page">Anypoint Visualizer</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">詳細は、​<a href="https://docs.mulesoft.com/visualizer/#visualizer-hyperforce" class="xref page">「Anypoint Visualizer Features by Control Plane (コントロールプレーンごとの Anypoint Visualizer 機能)」</a>​を参照してください。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/api-community-manager/" class="xref page">API コミュニティマネージャー</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/design-center/design-create-publish-api-specs" class="xref page">API Designer</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/api-experience-hub/" class="xref page">API Experience Hub</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/api-functional-monitoring/" class="xref page">API 機能監視</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/api-governance/" class="xref page">API Governance</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/design-center/design-mocking-service" class="xref page">API モッキングサービス</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock"><a href="https://docs.mulesoft.com/cloudhub/" class="xref page">CloudHub</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ほかのすべての機能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">グローバル CloudHub デプロイメント</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="5"><p class="tableblock"><a href="https://docs.mulesoft.com/cloudhub-2/" class="xref page">CloudHub 2.0</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ほかのすべての機能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top" rowspan="5"><p class="tableblock">詳細は、​<a href="https://docs.mulesoft.com/cloudhub-2/#cloudhub2-hyperforce" class="xref page">「CloudHub 2.0 Features by Control Plan (コントロールプレーンごとの CloudHub 2.0 機能)」</a>​を参照してください。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">デフォルトエグレスルートの削除</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">グローバルクラウドデプロイメント</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">非公開スペース</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">非公開スペース - VPN</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">コネクタ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">データローダー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="4"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/gateway-home/#anypoint_flex_gateway" class="xref page">Flex Gateway</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API キーメトリクス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top" rowspan="4"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続モードで実行される Flex Gateway</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ローカルモードで実行される Flex Gateway</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">管理 Flex Gateway</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ハイブリッドスタンドアロンデプロイメント</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/idp/" class="xref page">IDP</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/gateway-home/#anypoint_mule_gateway" class="xref page">Mule ゲートウェイ</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule ゲートウェイプロキシ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule ゲートウェイポリシー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/mule-runtime/latest/" class="xref page">Mule Runtime Engine</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule 3. は EOL に達したため、サポートされません。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/munit/latest/" class="xref page">MUnit</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="6"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/object-store/" class="xref page">Object Store V2</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ほかのすべての機能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top" rowspan="6"><p class="tableblock">詳細は、​<a href="https://docs.mulesoft.com/jp/object-store/#os-features-control-plane" class="xref page">「Object Store Features by Control Plane (コントロールプレーンごとのオブジェクトストア機能)」</a>​を参照してください</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続アプリケーション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 1.0 デプロイメント</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Object Store v2 Stats API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用量チャート (アクセス管理)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用状況レポート (使用状況)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/rpa-home/" class="xref page">RPA</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/runtime-fabric/latest/" class="xref page">Runtime Fabric</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この機能を利用するには、アカウントマネージャーにお問い合わせください。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/general/usage-reports" class="xref page">使用状況レポート</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
</tbody>
</table>

## [](#コントロールプレーンリージョン)コントロールプレーンリージョン

次の表は、Hyperforce の使用可能なクラウドリージョンと予定されているクラウドリージョンを示しています。

- 使用可能: 現在 Hyperforce で使用できるクラウドリージョン。
- 予定あり: Hyperforce で今後サポートされる予定のクラウドリージョン。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">場所</th>
<th class="tableblock halign-left valign-top">リージョンコントロールプレーン</th>
<th class="tableblock halign-left valign-top">Anypoint Platform URL</th>
<th class="tableblock halign-left valign-top">状況</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">北米</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カナダクラウド</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>ca1.platform.mulesoft.com</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">アジア太平洋</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">日本クラウド</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>jp1.platform.mulesoft.com</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">北米</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">US クラウド</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>anypoint.mulesoft.com</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ヨーロッパ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">EU クラウド</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>eu1.platform.mulesoft.com</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">予定あり</p></td>
</tr>
</tbody>
</table>

## [](#mule-runtime-バージョンの互換性)Mule Runtime バージョンの互換性

- Hyperforce は、サポートされている Mule Runtime Engine バージョン 4.4.0 以降と互換性があります。
- Hyperforce では、Mule Runtime Engine LTS および Edge リリースチャネルがサポートされています。推奨される顧客プロファイルは LTS です。詳細は、[Edge and LTS Releases for Mule](https://docs.mulesoft.com/jp/release-notes/mule-runtime/lts-edge-release-cadence)を参照してください。

## [](#コントロールプレーンへの-mule-アプリケーションのデプロイ)コントロールプレーンへの Mule アプリケーションのデプロイ

Mule アプリケーションをリージョンコントロールプレーンにデプロイする場合、CloudHub 2.0 の非公開スペースまたは共有スペースにデプロイします。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">リージョンコントロールプレーン</th>
<th class="tableblock halign-left valign-top">デプロイメント設定</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>US クラウド</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/cloudhub-2/ch2-deploy" class="xref page">「CloudHub 2.0 へのアプリケーションのデプロイ」</a>​および​<a href="https://docs.mulesoft.com/cloudhub-2/ch2-architecture#shared-global-regions" class="xref page">「共有グローバルリージョン」</a>​を参照してください。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>その他のクラウド</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>その他のクラウドリージョンにデプロイするには、次のタスクを実行します。<br></p>
</div>
<div class="olist arabic">
<ol class="arabic">
<li>
<p>Anypoint Platform エンドポイントの URL をリージョンコントロールプレーンエンドポイントに変更します。<br></p>
<div class="ulist">
<ul>
<li>
<p><a href="https://docs.mulesoft.com/jp/hyperforce/configure-mule-hyperforce" class="xref page">コントロールプレーンにアクセスするように Mule を設定する</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/exchange/to-publish-assets-maven#publish-an-asset-to-exchange-using-maven" class="xref page">Maven を使用して Exchange にアセットをパブリッシュする</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/anypoint-code-builder/start-acb#change-clouds" class="xref page">Anypoint Code Builder を別のコントロールプレーンに設定する</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/studio/hyperforce-configuration" class="xref page">コントロールプレーンの Anypoint Studio を設定する</a></p>
</li>
</ul>
</div>
</li>
<li>
<p><a href="https://docs.mulesoft.com/cloudhub-2/ch2-deploy" class="xref page">CloudHub 2.0 へのデプロイ</a></p>
</li>
</ol>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [Hyperforce にアクセスするための Mule の設定](https://docs.mulesoft.com/jp/hyperforce/configure-mule-hyperforce)
- [Hyperforce への Mule アプリケーションのデプロイ](https://docs.mulesoft.com/jp/hyperforce/)