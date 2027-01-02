---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 753bb9b3dc3add26c3df58d2120df033c6afc33831afc68c277739a42959faf7
title: API グループの API インスタンスの昇格
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/api-groups-promote-api-instance.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/api-groups-promote-api-instance
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 87c166e7032b5683a99918dc18b1adb14b32fbdd7124b78cb6df83203098d238
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# API グループの API インスタンスの昇格

API グループインスタンスをある環境から別の環境 (Sandbox から本番環境など) に昇格できます。API グループインスタンスを昇格しても、インスタンスの昇格元の環境は変更されません。ただし、昇格される API グループインスタンスを作成することで昇格先の環境が変更されます。

昇格された API グループインスタンスの API インスタンスは、元のグループインスタンスとは異なる可能性がありますが、定義 (関連アセット) は同じままです。

## [](#タスクの前提条件)タスクの前提条件

開始する前に、以下が完了していることを確認します。

- API グループインスタンスを昇格できる「API Group Administrator (API グループ管理者)」権限を取得する
- 昇格する API グループインスタンスの API が昇格先の環境にすでに存在することを確認する
    
    たとえば、昇格する API グループインスタンスに Facebook API が含まれている場合、昇格先の環境にその環境種別の Facebook API がすでに存在する必要があります。

API グループインスタンスを昇格する手順は、次のとおりです。

1. **\[Anypoint Platform\]**​ > ​**\[API Manager\]**​ に移動します。
2. **\[API Groups (API グループ)\]**​ > ​**\[Promote from environment (環境から昇格)\]**​ をクリックします。
3. **\[Source Environment (昇格元環境)\]**​ リストから、昇格する API の環境を選択します。
4. **\[API Group (API グループ)\]**​ リストから、API インスタンスが属する API グループを選択します。
5. **\[API Group version (API グループバージョン)\]**​ リストから、インスタンスが属する API グループのバージョンを選択します。
6. **\[API Group instance (API グループインスタンス)\]**​ リストから、昇格する API グループインスタンスを選択します。
7. 必要に応じて、昇格元環境から宛先環境に昇格するときに SLA 層を含める場合は、​**\[Import default limits from existent SLA Tiers (既存の SLA 層からデフォルト制限をインポート)\]**​ チェックボックスをオンにします。
    
    すべての層のデフォルト制限のみが昇格される点に注意してください。
8. **\[Promote (昇格)\]**​ をクリックします。