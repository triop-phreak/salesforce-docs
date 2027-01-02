---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7c04682161f3a2510c177c15785ea56baa158f573c70bb738d6e2713cde0b7ae
title: ポリシーの並び替え
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-gateway/policies-reorder.md
canonical_url: https://docs.mulesoft.com/jp/mule-gateway/policies-reorder
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5e4e2544584be4e09e19b54f29ca18a3a6c906807ce9b7914b99fccb0fa945ab
description: MuleSoft Documentation Site
products:
  - Mule ゲートウェイ
latest: true
---
# ポリシーの並び替え

Mule ゲートウェイで特定のポリシーをその他のポリシーより前に実行するには、内部ポリシーとカスタム API レベルポリシーの実行順序を設定することができます。ただし、API レベルポリシーを自動ポリシーより前に実行するように設定することはできません。

API Manager を介してポリシーを並び替えます。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content"><a href="https://docs.mulesoft.com/jp/mule-gateway/policies-included-cors" class="xref page">クロスオリジンリソース共有 (CORS) ポリシー</a>​の実行順序を設定することはできません。Mule ゲートウェイでは、CORS ポリシーは自動ポリシーおよび API レベルポリシーより前に実行されます。</td></tr></tbody></table>

## [](#mule-ゲートウェイ)Mule ゲートウェイ

Mule Gateway でポリシーを並び替える手順は、次のとおりです。

1. **\[Anypoint Platform\] > \[API Manager\]**​ に移動します。
2. **\[API Administration (API 管理)\]**​ で、ポリシーを並び替える API の名前をクリックします。
3. 左側のナビゲーションメニューから、​**\[Policies (ポリシー)\]**​ をクリックします。
4. 適用済みポリシーのリストの最上部で、​**\[Reorder policies (ポリシーを並び替え)\]**​ をクリックします。
5. **\[Reorder Applied Policies (適用済みポリシーの並び替え)\]**​ セクションで、上矢印と下矢印を使用して、ポリシーの順序を再編成します。
6. **\[Apply order (順序を適用)\]**​ をクリックします。

## [](#関連情報)関連情報

- [内部ポリシーディレクトリ](https://docs.mulesoft.com/jp/mule-gateway/policies-included-directory)