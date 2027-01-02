---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fea787b12fecf4ab5cf125dccc6c2d2ec8a786953a08b91f9d61098e35167a27
title: 使用状況レポート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/general/usage-reports.md
canonical_url: https://docs.mulesoft.com/jp/general/usage-reports
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b1a5cde1c6d7215af8e1fae1c894113aea0004e2e846869a0de98b9dede6824b
description: MuleSoft Documentation Site
products:
  - ホーム
latest: true
---
# 使用状況レポート

使用状況レポートでは、Anypoint Platform 製品全体のリソースの使用に関する有益なインサイトを提供する包括的な月次および日次サマリーが提供されます。使用量と請求サイクルを相関させることで、コストへの影響要因に関するインサイトを取得できます。これにより、予算を積極的に管理し、情報に基づいた意思決定を行ってリソースの割り当てを最適化できます。

従量制の Anypoint Platform 製品を使用する場合、MuleSoft は使用量を測定して、日および月単位でレコードを集約します。月次および日次使用状況レポートは 3 日遅れます。つまり、本日の使用状況は 3 日後に使用可能になります。すべてのレポートは UTC 時間標準を使用して計算されます。たとえば、毎日の使用量は 00:00 から 00:00 UTC の範囲で集約されます。

毎日の使用量は 3 か月間保持され、毎月の使用量は最大 5 年間保持されます。

使用量ベースの価格設定モデルを使用する組織は、レポートからの実際の使用量を既存の契約と比較することができます。ただし、使用状況レポートは請求を目的としたものではありません。使用量メトリクスと価格設定についての詳細は、​[Anypoint Platform 価格設定](https://docs.mulesoft.com/jp/general/pricing) and [使用量および価格設定メトリクスリファレンス](https://docs.mulesoft.com/jp/general/usage-metrics)​を参照してください。

月次ステートメントや vCore 割り当てなどの一部の使用状況データは、Anypoint Platform または Salesforce 製品の異なる領域に表示されます。

- Mule フロー、Mule メッセージ、データスループットを含む Mule Runtime の月次ステートメントは主請求連絡先に送信されます。
    
    RPA、Composer、インテリジェントドキュメント処理 (IDP)、Salesforce Flow Orchestration、MuleSoft for Flow の​[自動化クレジット](https://docs.mulesoft.com/usage-home/automation-credits-usage-and-rates)​は主請求連絡先に送信されます。
    
    詳細は、Salesforce の [「アカウントの概要 (月次)」](https://help.salesforce.com/s/articleView?id=000390885&type=1)​を参照してください。
- コントラクトエンタイトルメントの 80% および 90% に達した使用状況のアラートは、自動的に主請求連絡先メールアドレスに送信されます。主請求連絡先は、しきい値に達すると毎月アラートを取得します。
    
    詳細は、 [「Salesforce 使用状況アラートの FAQ」](https://help.salesforce.com/s/articleView?id=004811177&type=1)​ナレッジ記事を参照してください。
- Runtime Manager vCore 割り当て情報とその他のメトリクスはアクセス管理に表示されます。
    
    詳細は、​[Runtime Manager メトリクス](https://docs.mulesoft.com/usage-home/usage-metrics#runtime-manager-metrics)​を参照してください。

Government Cloud および Anypoint Private Cloud Edition の使用状況は、使用状況レポートでは利用できません。

## [](#products-usage-reports)使用状況レポートで使用可能な製品

使用状況レポートでは次の製品を使用できます。

- Anypoint MQ
- API Experience Hub
- API Governance
- API Manager
- Flex Gateway
- インテリジェントドキュメント処理 (IDP)
- Mule Runtime
- Object Store v2

## [](#サポート対象の-mule-runtime-バージョン)サポート対象の Mule Runtime バージョン

Mule Runtime の使用状況レポートを表示するには、すべてのアプリケーション (本番および Sandbox) で次の Mule バージョンを使用する必要があります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Deployment Type (デプロイメント種別)</th>
<th class="tableblock halign-left valign-top">バージョン要件</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 以降の最新の日付パッチバージョン</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.9 および 4.2.0 以降の最新の日付パッチバージョン</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>次のいずれかのバージョンまたは任意の以降の日付パッチ:</p>
</div>
<div class="paragraph">
<p>Mule 4 イメージのバージョン:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>4.5.0 以降</p>
</li>
<li>
<p>4.4.0-20230111-1</p>
</li>
<li>
<p>4.3.0-20221212-2</p>
</li>
<li>
<p>4.2.2-20221027-7</p>
</li>
<li>
<p>4.2.1-20221027-7</p>
</li>
<li>
<p>4.2.0-20221027-6</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>Mule 3 イメージのバージョン:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>3.9.5-20230424-2</p>
</li>
<li>
<p>3.9.4-20230424-1</p>
</li>
<li>
<p>3.9.3-20230424-1</p>
</li>
<li>
<p>3.9.2-20230424-1</p>
</li>
<li>
<p>3.9.1-20230424-1</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ハイブリッドスタンドアロン</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>次のいずれかのバージョンまたは任意の以降の日付パッチ:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>4.6.0 以降</p>
</li>
<li>
<p>4.4.0-20221111</p>
</li>
<li>
<p>4.3.0-20221024</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>Runtime Manager エージェント 2.7.0 以降</p>
</div></div></td>
</tr>
</tbody>
</table>

手動で、または毎月のパッチサイクル中にサポートされるバージョンでアプリケーションを再デプロイする必要があります。毎月のパッチサイクルは、CloudHub および CloudHub 2.0 アプリケーションでのみ適用されます。

以前に成功したアプリケーション設定に​[ロールバック](https://docs.mulesoft.com/cloudhub-2/ch2-update-apps#roll-back-to-a-previous-successful-configuration)​できます。ただし、使用状況レポートでサポートされない Mule バージョンがアプリケーションで使用されている場合、変更をデプロイする前に準拠 Mule バージョンを選択する必要があります。デプロイメント後に、以前に選択した設定とサポートされるランタイムで新しい設定が作成されます。

## [](#始める前に)始める前に

使用状況レポートは、ルート組織にサインインしている場合のみ使用でき、ビジネスグループレベルでは表示されません。

使用状況レポートにアクセスするには、​[「Usage Viewer (使用状況閲覧者)」権限](https://docs.mulesoft.com/jp/access-management/permissions-by-product#usage)​が必要です。この権限がない場合は、組織のシステム管理者に連絡してアクセス権を要求してください。「Usage Viewer (使用状況閲覧者)」権限は、ビジネスグループレベルではなく​[ルート組織レベルで適用](https://docs.mulesoft.com/jp/access-management/managing-permissions)​する必要があります。

## [](#使用状況レポートにアクセスする)使用状況レポートにアクセスする

1. ルート組織の「Usage Viewer (使用状況閲覧者)」権限を持つアカウントを使用して Anypoint Platform にサインインします。
2. Anypoint Platform ナビゲーションバーでビジネスグループセレクターをクリックし、ルート組織レベルにいることを確認します。
3. Anypoint Platform ナビゲーションバーで、自分のユーザー名アイコンをクリックし、​**\[Usage Reports (使用状況レポート)\]**​ を選択します。
4. 使用状況レポートを表示する製品を選択します。
5. **\[Monthly Usage Report (月次使用状況レポート)\]**​ または ​**\[Daily Usage Report (日次使用状況レポート)\]**​ をクリックします。
6. 表示する使用状況レポートの月または日を選択します。 選択した製品について、Anypoint Platform でデータを収集した日付のみ使用できます。
    
    使用状況レポートが表示され、​[選択した製品に依存する](https://docs.mulesoft.com/jp/general/usage-metrics)​使用量メトリクス一式が表示されます。

## [](#export-usage-reports)CSV ファイルへの使用状況レポートのエクスポート

日次および月次使用状況レポートの両方を CSV ファイルにエクスポートできます。これらのメトリクスは、使用状況レポートで使用可能なデータに一致します。

1. ダウンロードする使用状況レポートに移動します。
2. **\[Export as CSV (CSV としてエクスポート)\]**​ をクリックします。

## [](#使用状況-api)使用状況 API

プログラムで使用状況データにアクセスするには、Anypoint 使用状況 API を使用します。この API では、日次と月次の両方の詳細が提供されます。使用状況メトリクスは、ビジネスグループやアプリケーション別に整理されます。これにより、製品の消費に関する詳細なインサイトを取得できます。

API を使用するには、 [Anypoint 使用状況 API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a/usage-api/)​ の API ドキュメントを参照して、アクセスや実装の詳細を確認してください。ユーザーが使用状況 API にアクセスするには、「Usage Viewer (使用状況閲覧者)」権限が必要です。

## [](#usage-reports-on-control-planes)コントロールプレーンの使用状況レポート

日本とカナダのコントロールプレーンでは、使用状況レポートのすべての機能がサポートされます。

## [](#関連情報)関連情報

- [Anypoint API Governance Overview](https://docs.mulesoft.com/api-governance/)
- [API Manager 2.x](https://docs.mulesoft.com/jp/api-manager/latest/)