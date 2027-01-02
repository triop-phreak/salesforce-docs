---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 946ca0b3d5e4959c8cec87a0b4e68fc9557e38e10876dc56bed72cbddc03a5a0
title: トランジットゲートウェイアタッチメントの管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub/tgw-manage-arm.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub/tgw-manage-arm
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 80e06819400ab9fee295bdf225579c1ac87fb38f68db6330336609e587639479
description: MuleSoft Documentation Site
products:
  - CloudHub
latest: true
---
# トランジットゲートウェイアタッチメントの管理

Anypoint Runtime Manager を使用して、ルートテーブルからのルートの追加や削除、またはトランジットゲートウェイからの Anypoint VPN のデタッチなど、トランジットゲートウェイアタッチメントを管理します。

## [](#トランジットゲートウェイアタッチメントの名前を変更する)トランジットゲートウェイアタッチメントの名前を変更する

AWS のアタッチメント名に合うようにトランジットゲートウェイアタッチメントの名前を変更する必要がある場合もあります。

トランジットゲートウェイアタッチメントの名前を変更する手順は、次のとおりです。

1. **\[Transit Gateways (トランジットゲートウェイ)\]**​ ページで、トランジットゲートウェイメニュー (​**\[…​\]**​) をクリックして ​**\[Edit name (名前を編集)\]**​ を選択します。
    
    ![トランジットゲートウェイメニューの \[Edit name (名前を編集)\] オプション](_images/tgw-rename.png)
2. ポップアップウィンドウに名前を入力し、​**\[Save (保存)\]**​ をクリックします。

## [](#トランジットゲートウェイのルートテーブルへのルートの追加)トランジットゲートウェイのルートテーブルへのルートの追加

トランジットゲートウェイを通じて新しいサブネットにアクセスできるようにするために、ルートを追加する必要がある場合もあります。

1. Anypoint Platform で、​**\[Transit Gateways (トランジットゲートウェイ)\]**​ > ​**\[VPCs (VPC)\]**​ に移動して ​**\[Add Route (ルートを追加)\]**​ をクリックします。
2. **\[Add VPC Route (VPC ルートを追加)\]**​ ウィンドウで、CIDR 表記を使用して AWS VPC のサブネットを 1 つ入力します。
    
    ![「Add VPC route (VPC ルートを追加)」](/mulesoft/current/ja-jp/cloudhub/_images/tgw-add-vpc-route.png)
3. **\[Add Route (ルートを追加)\]**​ をクリックします。
    
    Anypoint Platform により、AWS への新しいルートが送信されます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">新しいルートを追加すると、プラットフォームで VPC の既存のルートと競合していないか、静的であるか、または BGP 接続から伝播されているかどうかが確認されます。新しいルートが重複している場合、既存のルートを削除するか、新しいルートを小さいルートに分割して競合を回避します。</td></tr></tbody></table>

ルートの追加に成功したら、​**\[Transit Gateways (トランジットゲートウェイ)\]**​ ページに ​**\[Route added (ルートが追加されました)\]**​ というメッセージが表示され、​**\[Transit Gateways (トランジットゲートウェイ)\]**​ ページのルートテーブルにルートの CIDR が表示されます。

ルートテーブルで、追加されたルートの ​**\[Next Hop (次のホップ)\]**​ 列の値として ​**\[Transit Gateway (トランジットゲートウェイ)\]**​ が表示されます。

トランジットゲートウェイにアタッチされた特定のルートは、​**\[Transit Gateway Routes (トランジットゲートウェイルート)\]**​ に表示されます。VPC のその他のルートは、​**\[VPC Routes (VPC ルート)\]**​ に表示されます。

![ルートテーブルの \[Next Hop (次のホップ)\] 列の \[Transit Gateway (トランジットゲートウェイ)\]](_images/tgw-route-added.png)

## [](#トランジットゲートウェイのルートテーブルからのルートの削除)トランジットゲートウェイのルートテーブルからのルートの削除

トランジットゲートウェイからサブネットにアクセスできる必要がなくなった場合、ルートを削除する必要がある場合もあります。

ルートを削除する手順は、次のとおりです。

1. **\[Transit Gateways (トランジットゲートウェイ)\]**​ ページの ​**\[VPCs (VPC)\]**​ セクションで、ルートテーブルの適切なトランジットゲートウェイルート行の ​**\[X\]**​ アイコンをクリックします。
    
    ![「VPCs (VPC)」 セクションのルートの削除アイコン](/mulesoft/current/ja-jp/cloudhub/_images/tgw-remove-vpc-route.png)
2. 確認プロンプトで ​**\[Remove (削除)\]**​ をクリックします。

## [](#トランジットゲートウェイから-anypoint-vpc-をデタッチする)トランジットゲートウェイから Anypoint VPC をデタッチする

再アタッチできるように VPC をデタッチする必要がある場合もあります。

トランジットゲートウェイから VPC をデタッチすると、AWS のアタッチメントも削除されます。 VPC にデプロイされたアプリケーションは引き続き動作しますが、Amazon VPC および VPN には接続されなくなります。

トランジットゲートウェイから VPC をデタッチする手順は、次のとおりです。

1. **\[Transit Gateways (トランジットゲートウェイ)\]**​ ページで、VPC メニュー (​**\[…​\]**​) をクリックして ​**\[Detach (デタッチ)\]**​ を選択します。
    
    ![VPC メニューの \[Detach VPC (VPC をデタッチ)\] オプション](_images/tgw-detach-vpc.png)
2. 確認プロンプトで ​**\[Detach (デタッチ)\]**​ をクリックします。
    
    VPC のデタッチには数分かかることもあります。

## [](#トランジットゲートウェイから-anypoint-vpc-を削除する)トランジットゲートウェイから Anypoint VPC を削除する

AWS でアタッチメントを拒否した場合、Anypoint Platform で VPC アタッチメントが ​`rejected`​ と表示されます。 この場合、もう一度アタッチを試みる前にアタッチメントを削除する必要があります。

トランジットゲートウェイから VPC を削除する手順は、次のとおりです。

1. **\[Transit Gateways (トランジットゲートウェイ)\]**​ ページで、VPC メニュー (​**\[…​\]**​) をクリックして ​**\[Remove (削除)\]**​ を選択します。
2. 確認プロンプトで ​**\[Remove (削除)\]**​ をクリックします。
    
    VPC の削除には数分かかることもあります。
    
    VPC が削除されたら、​**\[Attach VPC (VPC をアタッチ)\]**​ ボタンが使用できるようになります。

## [](#anypoint-platform-からトランジットゲートウェイを削除する)Anypoint Platform からトランジットゲートウェイを削除する

エンタイトルメントの上限に達した場合や新しいトランジットゲートウェイへの接続を切り替える場合は、トランジットゲートウェイを削除する必要がある場合もあります。

トランジットゲートウェイに VPC がアタッチされていない場合、Anypoint Platform から削除できます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">トランジットゲートウェイを削除すると、AWS で Anypoint Platform でトランジットゲートウェイにアクセスするために使用しているリソース共有が削除されます。</td></tr></tbody></table>

Anypoint Platform からトランジットゲートウェイを削除する手順は、次のとおりです。

1. **\[Transit Gateways (トランジットゲートウェイ)\]**​ ページで、トランジットゲートウェイメニュー (​**\[…​\]**​) をクリックして ​**\[Remove (削除)\]**​ を選択します。
    
    ![トランジットゲートウェイメニューの \[Remove (削除)\] オプション](_images/tgw-remove.png)
    
    VPC がアタッチされている場合、Anypoint Platform ではトランジットゲートウェイを削除できません。
    
    **\[Transit Gateways (トランジットゲートウェイ)\]**​ ページに VPC がリストされていないがトランジットゲートウェイを削除できない場合、アクセス権のない別のビジネスグループに属す VPC にトランジットゲートウェイがアタッチされている可能性もあります。
2. 確認プロンプトで ​**\[Remove (削除)\]**​ をクリックします。

## [](#関連情報)関連情報

- [トランジットゲートウェイアタッチメントのトラブルシューティング](https://docs.mulesoft.com/jp/cloudhub/tgw-troubleshoot)
- [トランジットゲートウェイへのアタッチ](https://docs.mulesoft.com/jp/cloudhub/tgw-attach-arm)
- [トランジットゲートウェイアタッチメント](https://docs.mulesoft.com/jp/cloudhub/tgw-about)
- [Virtual Private Cloud](https://docs.mulesoft.com/jp/cloudhub/virtual-private-cloud)
- [Runtime Manager の VPC の作成と更新](https://docs.mulesoft.com/jp/cloudhub/vpc-tutorial)
- [ユーザーへの権限とロールの付与](https://docs.mulesoft.com/jp/access-management/users#grant-permissions-and-roles-to-users)