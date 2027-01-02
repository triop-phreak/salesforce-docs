---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f56ccf6e6beb24a1264be1643d5f9651b745615d8e948c9b75a50662d53cd324
title: デプロイメントの準備
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/processautomation-prepare-deployment.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/processautomation-prepare-deployment
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 77b56569eb8d49f0d42a925d0faec32be209bdfdebcb6f65024ef63269ae50e4
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# デプロイメントの準備

自動化のメンテナンスに必要な時間を短縮してエラー率を低減するために、再利用可能なデータコンテナを作成できます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 40%;">
<col style="width: 40%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>データコンテナの種別</strong></th>
<th class="tableblock halign-left valign-top"><strong>使用量</strong></th>
<th class="tableblock halign-left valign-top"><strong>可能なリンク先</strong>​</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">グローバル変数</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>次のデータ型の値を格納:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Alphanumeric (英数字)</p>
</li>
<li>
<p>Integer (整数)</p>
</li>
<li>
<p>Float (浮動小数点)</p>
</li>
<li>
<p>Boolean (ブール)</p>
</li>
<li>
<p>Coordinates</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロセス自動化の実行設定のアクティビティパラメーター</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ログイン情報</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">外部アプリケーションや Web サービスのログインデータを格納</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロセス自動化の実行設定のアクティビティパラメーター</p></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [RPA Builder: アクティビティパラメーター](https://docs.mulesoft.com/rpa-builder/latest/toolbox-variable-handling-activity-parameters)
- [テスト設定のリンク可能なアクティビティパラメーター](https://docs.mulesoft.com/jp/rpa-manager/processautomation-deploy#test-configuration-link-globals)
- [本番設定のリンク可能なアクティビティパラメーター](https://docs.mulesoft.com/jp/rpa-manager/processautomation-deploy#production-configuration-link-globals)
- [呼び出し可能な設定のリンク可能なアクティビティパラメーター](https://docs.mulesoft.com/jp/rpa-manager/processautomation-deploy#invokable-configuration-link-globals)