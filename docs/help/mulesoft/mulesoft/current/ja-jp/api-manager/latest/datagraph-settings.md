---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 02047989d93c42136d23250e5bd5c2a8838c4e4d5e2f24ea669178c9eb0a9402
title: Anypoint DataGraph 管理設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/datagraph-settings.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/datagraph-settings
source_site: docs.mulesoft.com
content_type: documentation
content_hash: adc6dfc27ccbe3466eaa9611ef3a65a7a0b89a3b88e9ebefe4fd64c44de3dba8
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# Anypoint DataGraph 管理設定

DataGraph の \[Administration (管理)\] 設定ページでは、環境の選択、エンドポイントの表示と編集、ポリシーの設定、クライアントプロバイダーの設定を行うことができます。

![Anypoint DataGraph の \[Administration (管理)\] ページが表示されている図](_images/datagraph-settings.png)

<table>
<tbody><tr>
<td><i class="conum" data-value="1"></i><b>1</b></td>
<td><strong>[Switch Environment (環境の切り替え)]</strong>​ コントロール。このコントロールをクリックすると、組織に追加した環境のリストが表示されます。切り替える環境を選択します。</td>
</tr>
<tr>
<td><i class="conum" data-value="2"></i><b>2</b></td>
<td><strong>[Consumer endpoint (コンシューマーエンドポイント)]</strong>​ 編集オプション。現在のエンドポイントを編集するには、​<strong>[Edit consumer endpoint (コンシューマーエンドポイントを編集)]</strong>​ アイコンをクリックします。システムで生成されたエンドポイントに戻すには、​<strong>[Revert (戻す)]</strong>​ アイコンをクリックします。</td>
</tr>
<tr>
<td><i class="conum" data-value="3"></i><b>3</b></td>
<td><strong>[DataGraph Policies (DataGraph ポリシー)]</strong>​ 設定オプション。統合スキーマへの要求を登録済みのクライアントアプリケーションからのみに制限するか、要求に SLA ベースのレート制限を設定するか、統合スキーマのエンドポイントにアクセスできるすべてのユーザーからの要求を許可するかを選択できます。</td>
</tr>
<tr>
<td><i class="conum" data-value="4"></i><b>4</b></td>
<td><strong>[DataGraph external client providers (DataGraph 外部クライアントプロバイダー)]</strong>​ コントロール。組織のシステム管理者によって以前に設定された外部クライアントプロバイダーのリストを表示するには、このコントロールをクリックします。リストからプロバイダーを選択します。Anypoint DataGraph でクエリを実行するには、外部クライアントプロバイダーから適切なログイン情報を取得します。
<div class="paragraph">
<p>システム管理者が外部クライアントプロバイダーを設定していない場合、この項目は使用できません。</p>
</div></td>
</tr>
</tbody></table>

## [](#関連情報)関連情報

- [Anypoint DataGraph の権限](https://docs.mulesoft.com/jp/datagraph/permissions)
- [Anypoint DataGraph でサポートされる認証方法](https://docs.mulesoft.com/jp/datagraph/security)