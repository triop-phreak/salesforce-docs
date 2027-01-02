---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5f2ab176aef342565b76aec2923a7b580bfeeae5626fc9649f3e66173aab43c7
title: シンプルセキュリティマネージャーポリシー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-gateway/policies-mule3-simple-security-manager.md
canonical_url: https://docs.mulesoft.com/jp/mule-gateway/policies-mule3-simple-security-manager
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 75b02d96ec7e4cd4afd8b1b79c36d370c1e7ae829328ce25c281d771f801e81f
description: MuleSoft Documentation Site
products:
  - Mule ゲートウェイ
latest: true
---
# シンプルセキュリティマネージャーポリシー

シンプルセキュリティマネージャーポリシーでは、ポリシーレベルで定義できるユーザー名とパスワードを使用してセキュリティマネージャーを設定できます。

## [](#前提条件)前提条件

このドキュメントは、読者が、管理される API バージョンの API バージョン所有であること、または組織システム管理者ロールのメンバーであることを前提としています。

## [](#このポリシーのしくみ)このポリシーのしくみ

このポリシーは、セキュリティマネージャーを必要とするポリシー (基本認証ポリシーなど) によって使用されるシンプルセキュリティマネージャーとして機能します。1 つのユーザー名とパスワードの組み合わせのみを検証します。通常、テスト/デモ目的に使用されます。

このポリシーをセットアップするときには、以前に設定したユーザー名とパスワードを指定する基本認証メカニズムを使用し、API に要求を送信する必要があります。

## [](#ポリシーの設定)ポリシーの設定

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">要素</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Username (ユーザー名)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>シンプルセキュリティマネージャーポリシーが要求の認証に使用するユーザー名。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Password (パスワード)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>シンプルセキュリティマネージャーポリシーが要求の認証に使用するパスワード。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [LDAP セキュリティマネージャー](#api-manager::policy-mule3-ldap-security-manager.adoc)