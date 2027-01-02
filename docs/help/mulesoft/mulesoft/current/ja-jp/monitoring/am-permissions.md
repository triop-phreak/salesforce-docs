---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f4a17d60be82b10106e9bc19a1ed88bd77645ad87362fb3643f18c2993359d29
title: Anypoint Monitoring の権限の管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/monitoring/am-permissions.md
canonical_url: https://docs.mulesoft.com/jp/monitoring/am-permissions
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7e87b41f57c02a97e11a3cdd1418cdb89e6ec158429540c6f12957e8b79c06bb
description: MuleSoft Documentation Site
products:
  - 監視
latest: true
---
# Anypoint Monitoring の権限の管理

Anypoint Monitoring には、アセットへのアクセス権を制御する製品固有の権限があります。

Unresolved include directive in modules/ROOT/pages/am-permissions.adoc - include::access-management::partial$include-permissions-monitoring.adoc\[\]

一部のデプロイメントの API やアプリケーションのデータを表示および参照するには、「Monitoring Administrator (Monitoring 管理者)」権限と「Anypoint Monitoring Viewer (Anypoint Monitoring 閲覧者)」権限に加えて、アセット固有の権限が必要です。たとえば、「Anypoint Monitoring Viewer (Anypoint Monitoring 閲覧者)」権限があり、ハイブリッド Mule アプリケーションデプロイメントの Anypoint Monitoring データを参照する必要がある場合、アプリケーションのデプロイ先の同じ環境で「Read Applications (アプリケーションの参照)」権限 (Runtime Manager から) も必要です。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 10%;">
<col style="width: 10%;">
<col style="width: 40%;">
<col style="width: 40%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">リリース種別</th>
<th class="tableblock halign-left valign-top">権限</th>
<th class="tableblock halign-left valign-top">可能になる操作</th>
<th class="tableblock halign-left valign-top">権限種別</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ハイブリッドデプロイメントデータ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Read Applications (アプリケーションの参照)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ハイブリッドデプロイメントのアプリケーションデータを参照する。<a href="https://docs.mulesoft.com/jp/monitoring/am-installing" class="xref page">ハイブリッドデプロイメントの Monitoring のセットアップ</a> も参照してください。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/access-management/permissions-by-product#runtime-manager" class="xref page">Runtime Manager</a>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><div class="content"><div class="paragraph">
<p>Flex Gateway デプロイメントデータ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>View API Alerts (API アラートの参照)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Flex API データの API アラートを参照する。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/access-management/permissions-by-product#api-manager" class="xref page">API Manager</a>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Read Servers (サーバーの参照)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーおよび Flex Gateway リソースを参照する。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/access-management/permissions-by-product#runtime-manager" class="xref page">Runtime Manager</a></p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [アクセス管理チーム](https://docs.mulesoft.com/jp/access-management/teams)
- [アクセス管理ロール](https://docs.mulesoft.com/jp/access-management/roles)
- [アクセス管理の権限の管理](https://docs.mulesoft.com/jp/access-management/managing-permissions)
- [アクセス管理の外部組織アクセス](https://docs.mulesoft.com/jp/access-management/external-organization-access)
- [API Manager の権限](https://docs.mulesoft.com/jp/api-manager/latest/environment-permission-task)
- [CloudHub 2.0 の権限](https://docs.mulesoft.com/cloudhub-2/ps-assign-permissions)