---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a2ce26d63c1aef454ed396fb4d6259523c0f22989790c916751bef46b129a9d4
title: トランジットゲートウェイアタッチメントのトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub/tgw-troubleshoot.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub/tgw-troubleshoot
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5228ac3be8b65d265cd341650aec9cb4370edc17c9aa3bac9ee820909e681e07
description: MuleSoft Documentation Site
products:
  - CloudHub
latest: true
---
# トランジットゲートウェイアタッチメントのトラブルシューティング

以下に、トランジットゲートウェイへのアタッチを試みると発生する可能性があるエラーをいくつか示します。

## [](#トランジットゲートウェイにアタッチできない)トランジットゲートウェイにアタッチできない

トランジットゲートウェイへのアタッチを試みたときに ​`Resource Share Not Found`​ エラーが表示された場合は、次の手順を実行してください。

1. 指定した ​**\[ID\]**​ および ​**\[Owner (オーナー)\]**​ の値が正しいことを確認します。
2. リージョンがトランジットゲートウェイのリージョンと一致することを確認します。
3. これらの値を編集するには鉛筆アイコンをクリックします。

## [](#トランジットゲートウェイを削除できない)トランジットゲートウェイを削除できない

**\[Transit Gateways (トランジットゲートウェイ)\]**​ ページに VPC がリストされていないがトランジットゲートウェイを削除できず ​`Can’t remove this transit gateway`​ エラーが表示された場合、アクセス権のない別のビジネスグループに属す VPC にトランジットゲートウェイがアタッチされている可能性もあります。

## [](#トランジットゲートウェイを表示できない)トランジットゲートウェイを表示できない

Runtime Manager では、常にルートビジネスグループレベルでトランジットゲートウェイを追加します。 トランジットゲートウェイを表示するには、「CloudHub Network Viewer (CloudHub ネットワーク閲覧者)」権限が必要です。

## [](#トランジットゲートウェイを変更できない)トランジットゲートウェイを変更できない

トランジットゲートウェイを変更するには、「CloudHub Network Admin (CloudHub ネットワーク管理者)」権限が必要です。

## [](#トランジットゲートウェイの状況が不明である)トランジットゲートウェイの状況が不明である

トランジットゲートウェイの状況が ​`Unknown`​ の場合、AWS のリソース共有が無効にされているか削除されています。

**\[Transit Gateways (トランジットゲートウェイ)\]**​ ページの ​**\[View on AWS (AWS で表示)\]**​ ボタンをクリックして、AWS でこの問題を解決してください。

![\[Transit Gateways (トランジットゲートウェイ)\] ページの \[View on AWS (AWS で表示)\] ボタン](_images/tgw-view-on-aws.png)

## [](#vpc-アタッチメントが拒否される)VPC アタッチメントが拒否される

トランジットゲートウェイへの VPC のアタッチを試みたときに ​`The attachment was rejected in AWS`​ エラーが表示された場合は、VPC を削除して再アタッチします。

[「トランジットゲートウェイから Anypoint VPC を削除する」](https://docs.mulesoft.com/jp/cloudhub/tgw-manage-arm#remove-an-anypoint-vpc-from-the-transit-gateway)​を参照してください。

## [](#サブネットがすでにルートテーブルに追加されている)サブネットがすでにルートテーブルに追加されている

`This subnet has already been added to this route table`​ エラーが表示された場合、別のサブネットをテーブルに追加します。

## [](#cidr-サブネットが無効である)CIDR サブネットが無効である

`Please enter a single subnet in CIDR notation`​ エラーが表示された場合は、サブネットが正しい CIDR 形式であることを確認します。

## [](#attach-vpc-vpc-をアタッチ-ボタンが無効である)\[Attach VPC (VPC をアタッチ)\] ボタンが無効である

**\[Attach VPC (VPC をアタッチ)\]**​ ボタンが無効な場合、アクセスできるすべての VPC がすでにトランジットゲートウェイにアタッチされています。

## [](#接続の上限に達した)接続の上限に達した

`Connections limit has been reached (max=4, used=4) for the organization`​ のようなエラーが表示された場合、すべてのネットワーク接続エンタイトルメント (VPC/VPN ライセンス) をコンシュームしています。 アカウントチームに連絡して追加のライセンスをご購入ください。

## [](#関連情報)関連情報

- [トランジットゲートウェイのルートテーブルからのルートの削除](https://docs.mulesoft.com/jp/cloudhub/tgw-manage-arm#remove-a-route-from-the-transit-gateway-route-table)
- [トランジットゲートウェイのルートテーブルへのルートの追加](https://docs.mulesoft.com/jp/cloudhub/tgw-manage-arm#add-a-route-to-the-transit-gateway-route-table)
- AWS ドキュメントの [「Troubleshoot VPC attachment creation (VPC アタッチメント作成のトラブルシューティング)」](https://docs.aws.amazon.com/vpc/latest/tgw/tgw-vpc-attachments.html#transit-gateway-vpc-attch-troubleshooting)