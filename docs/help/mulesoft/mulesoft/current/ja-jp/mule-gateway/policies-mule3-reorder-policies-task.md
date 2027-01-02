---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e66b938817f5774f40a5149e911d68beb3fd82c317fed9393dd262c12724ae19
title: ポリシーの並び替え
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-gateway/policies-mule3-reorder-policies-task.md
canonical_url: https://docs.mulesoft.com/jp/mule-gateway/policies-mule3-reorder-policies-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 853c1e79d05abb660eda3d20b223f1f0ee4b75fb1a180a7e618ba11dbd9eb3c4
description: MuleSoft Documentation Site
products:
  - Mule ゲートウェイ
latest: true
---
# ポリシーの並び替え

この手順では、Anypoint Platform によって提供されたポリシーを並び替えます。ただし、CORS、調整、レート制限ポリシーは例外です。これらのポリシーの優先順位は最も高くなっています。これらのポリシーを適用すると、他のポリシーをそれより高いレベルに設定することはできません。

カスタムポリシーのポリシー実行順序を設定するには、policy タグ、before ブロック、after ブロックのいずれかを設定します。

1. Anypoint Platform で ​**\[API Manager\]**​ をクリックし、\[API Administration (API 管理)\] で ​**API バージョン**​をクリックします。
2. API バージョンの詳細ページで、​**\[Policies (ポリシー)\]**​ を選択します。
3. 適用済みポリシーのリストの最上部で、​**\[Edit Policy Order (ポリシー順序を編集)\]**​ をクリックして優先度を変更します。
4. **\[Reorder Applied Policies (適用済みポリシーの並び替え)\]**​ で、上矢印と下矢印を使用して、ポリシーの順序を再編成します。  
    たとえば、レート制限、IP 許可リスト、および XML 脅威保護ポリシーを適用する場合、並び替えることができるのは IP 許可リストと XML 脅威保護のみです。これは、レート制限が他のポリシーよりも優先されるためです。
5. **\[Apply order (順序を適用)\]**​ をクリックします。

## [](#関連情報)関連情報

- [ポリシーの無効化、編集、削除](https://docs.mulesoft.com/jp/mule-gateway/policies-mule3-disable-edit-remove)
- [カスタムポリシー](https://docs.mulesoft.com/jp/mule-gateway/policies-mule3-custom-policies)