---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f8f6835989f0f0d1e2246c2d9d4944cadebe00eca0aa0e212c02b257dbdaf420
title: Workday の追加設定情報 - Mule 4
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/workday-connector/12.0/workday-connector-config-topics.md
canonical_url: https://docs.mulesoft.com/jp/workday-connector/12.0/workday-connector-config-topics
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6883af4b46add93bad5d26fbf79688aae69a93ecc5cd8e11e806f59a4a333faf
description: MuleSoft Documentation Site
products:
  - Workday Connector
release: "12.0"
latest: false
---
# Workday の追加設定情報 - Mule 4

Configure the global element for the connector.

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration Name (設定名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>設定の名前。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection (接続)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>設定に関連付けられている接続。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Username (ユーザー名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ログインに使用するユーザー名を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Password (パスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対応するパスワードを入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Tenant Name (テナント名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Workday テナント ID を入力します。通常は、<code>acme_pt1</code>​ のようにサフィックス <code>pt1</code>​ が付加されます。
このパラメーターは式をサポートするため、このパラメーターの値を動的に変更できます。たとえば、式を使用してマルチテナント接続を作成できます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Host Name (ホスト名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Workday のいずれかのクラウドサーバーのホスト名を入力します。デフォルト値: ​<code>impl-cc.workday.com</code>​。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Custom Transport (カスタムトランスポート)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続アイドルタイムアウトおよび応答タイムアウト。プロキシ接続をセットアップします。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#次のステップ)次のステップ

これで設定が完了したので、Workday の[例](https://docs.mulesoft.com/jp/workday-connector/12.0/workday-connector-examples)​を試すことができます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)