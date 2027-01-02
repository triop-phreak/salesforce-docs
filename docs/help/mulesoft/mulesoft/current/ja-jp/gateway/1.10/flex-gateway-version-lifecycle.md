---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9f2a378bd3839f79c748b3ddf9fb98e6e2172ff7818b458876b9e6780fd768db
title: Flex Gateway バージョンのライフサイクル
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.10/flex-gateway-version-lifecycle.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.10/flex-gateway-version-lifecycle
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d4c6cece3b8392f2438dbb8872beab54b68d36d6ba05d5b4dc0cf54924a74735
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.10"
latest: false
---
# Flex Gateway バージョンのライフサイクル

Flex Gateway 1.9 以降、MuleSoft は Edge と長期サポート (LTS) という 2 つの新しいリリースチャネルを導入します。これらのリリースチャネルは管理 Flex Gateway と自己管理 Flex Gateway の両方に使用できます。

## [](#flex-gateway-用の-edge-および-lts-リリース)Flex Gateway 用の Edge および LTS リリース

このテーブルの情報は、要件に最適なリリースチャネルを決定する際に考慮してください。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">チャネル種別</th>
<th class="tableblock halign-left valign-top">リリースケイデンス</th>
<th class="tableblock halign-left valign-top">違い</th>
<th class="tableblock halign-left valign-top">サポート対象範囲</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Edge</strong>​</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>年 3 回</p>
</div>
<div class="ulist">
<ul>
<li>
<p>3 月</p>
</li>
<li>
<p>7 月</p>
</li>
<li>
<p>11 月</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新機能が含まれる頻度が多く、各リリースのサポート期間が短くなります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Flex Gateway 1.9 以降</p>
</div>
<div class="ulist">
<ul>
<li>
<p>4 か月間の標準サポート</p>
</li>
<li>
<p>4 か月間の延長サポート</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>Flex Gateway 1.8 以前</p>
</div>
<div class="ulist">
<ul>
<li>
<p><a href="https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/Agreements/versioning-back-support-policy.pdf">「MuleSoft Support Policy (MuleSoft サポートポリシー)」</a>​を参照してください。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>LTS</strong>​</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>年 1 回</p>
</div>
<div class="ulist">
<ul>
<li>
<p>3 月</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新機能が 1 年ごとのリリースに含まれ、各リリースのサポート期間が長くなります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Flex Gateway 1.9 以降</p>
</div>
<div class="ulist">
<ul>
<li>
<p>12 か月間の標準サポート</p>
</li>
<li>
<p>12 か月間の延長サポート</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>Flex Gateway 1.8 以前</p>
</div>
<div class="ulist">
<ul>
<li>
<p><a href="https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/Agreements/versioning-back-support-policy.pdf">「MuleSoft Support Policy (MuleSoft サポートポリシー)」</a>​を参照してください。</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

Flex Gateway 1.8 以前の詳細およびサポート期間については、 [「MuleSoft Support Policy (MuleSoft サポートポリシー)」](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/Agreements/versioning-back-support-policy.pdf)​を参照してください。

## [](#デプロイメントモデルとライフサイクル管理)デプロイメントモデルとライフサイクル管理

Flex Gateway ライフサイクル管理は、リリースチャネルやゲートウェイの種別に応じて異なります。 管理 Flex Gateway インスタンスは定期的に自動アップグレードされ、使用可能なパッチが月に 1 回適用されます。自己管理ゲートウェイは自動ではパッチ適用またはアップグレードされません。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">アクション</th>
<th class="tableblock halign-left valign-top">管理ゲートウェイ</th>
<th class="tableblock halign-left valign-top">自己管理ゲートウェイ</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>自動アップグレード</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>管理ゲートウェイはそれぞれのチャネル (Edge または LTS) 内の最新のマイナーバージョンに自動アップグレードされます。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Edge: 年 3 回</p>
</li>
<li>
<p>LTS: 年 1 回</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>自動アップグレード機能なし</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>パッチ適用</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>毎月の自動パッチ適用</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>それぞれのチャネル (Edge または LTS) のサポート期間内の Flex Gateway バージョンで利用できます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>自己アップグレード</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>スケジュールされた自動アップグレードより前にリリースチャネル (Edge または LTS) に一致する最新バージョンに手動でアップグレードできます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>常に利用可能</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ロールバック</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>まだリリースチャネルサポート期間内であれば前のバージョンに戻すことができます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>以前に使用していたバージョンに可能</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>再起動</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>常時</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>延長サポートの終了まで</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>実行維持</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>常時</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>延長サポートの終了まで</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サポート可能性</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>標準サポート (管理ゲートウェイが常に最新の Edge または LTS バージョンになるようにする自動アップグレード)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>延長サポートの終了まで。詳細は、 <a href="https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/Agreements/versioning-back-support-policy.pdf">「MuleSoft Support Policy (MuleSoft サポートポリシー)」</a>​を参照してください。</p>
</div></div></td>
</tr>
</tbody>
</table>

パッチ適用、アップグレード、ロールバック、ゲートウェイの削除については、​[「Maintaining a Flex Gateway (Flex Gateway の保守)」](https://docs.mulesoft.com/jp/gateway/1.10/flex-gateway-maintain)​を参照してください。