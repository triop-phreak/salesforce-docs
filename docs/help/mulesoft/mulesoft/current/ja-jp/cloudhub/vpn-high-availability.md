---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 37bdd19b7094937b3d770085c28ae2542648d28e3c81d8c0c5dc15bb3d65e96e
title: Anypoint VPN 高可用性
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub/vpn-high-availability.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub/vpn-high-availability
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f99ff8e0f65b66a81aa3f80d238cfbc729de8ea4c7cfa0c657522a4df480881e
description: MuleSoft Documentation Site
products:
  - CloudHub
latest: true
---
# Anypoint VPN 高可用性

VPN 接続は 2 つの VPN トンネルで構成されます。それぞれの VPN トンネルの終端は異なる可用性ゾーンにあり、VPC での可用性を高めています。必須のアップグレード中に、AWS では VPN 接続の 2 つのトンネルの片方が短時間だけ無効になることがあります。

カスタマーゲートウェイを設定するときは、冗長性を実現するために両方のトンネルを設定してください。片方のトンネルが使用不可になる (たとえば、メンテナンスによる停止) と、AWS では自動的にネットワークトラフィックをその特定の VPN 接続に使用可能なもう一方のトンネルに転送します。AWS では一方の VPN トンネルで更新を実行するときに、フェールオーバーを実現するためにもう一方のトンネルで下側のアウトバウンド Multi-Exit Discriminator (MED) 値を設定します。

AWS のサイト間 VPN の [SLA](https://aws.amazon.com/vpn/site-to-site-vpn-sla/)​ では接続ごとに 2 つの VPN エンドポイントが要求されます。 冗長な Anypoint VPN トンネル設定により、AWS の自動パッチ適用期間中の MuleSoft サービスダウンタイムを防止できます。

アプリケーションと関連する操作が Anypoint VPN の更新、問題、または個別の顧客ゲートウェイのエラーに対応できるようにするには、冗長な Anypoint VPN 接続を使用した高可用性を実装します。 各 Anypoint VPN 接続にはエンドポイントが 2 つあり、デフォルトで MuleSoft 側で高可用性 (HA) が提供されます。

## [](#前提条件)前提条件

- 各 VPN 接続に十分なエンタイトルメントがあること
- 異なる公開 IP アドレスを使用する 2 つの VPN エンドポイントがあること
- Runtime Manager に 2 つの VPN 接続があること

## [](#anypoint-vpn-を使用した高可用性の設定)Anypoint VPN を使用した高可用性の設定

次の例は、1 つの Anypoint VPC と 2 つの VPN 接続を使用した高可用性 VPN トポロジーを示しています。

MuleSoft 仮想プライベートゲートウェイ (VGW) では、1 つの Anypoint VPC 関連付けと最大 10 個の VPN 接続をサポートしています。 VPN ゲートウェイは同じデータセンター内で見つけることも、異なる物理的な場所で見つけることもできます。

すべての単一障害点をなくすには、2 つのカスタマーゲートウェイが異なるデータセンターにある必要があり、異なる都市にあるのが理想的です。理想としては、2 つ目のゲートウェイに障害回復ロケーションを使用してください。

![VPN 高可用性トポロジー](/mulesoft/current/ja-jp/cloudhub/_images/vpn-ha-topology.png)

BGP ルーティングを使用して、VPN-1 と VPN-2 経由の同じルートをアドバタイズします。ルーティングプロトコルによるパスの選択を制御する方法は、 [「Anypoint VPN Path Selection using BGP Routing (BGP ルーティングを使用した Anypoint VPN パスの選択)」](https://help.mulesoft.com/s/article/Anypoint-VPN-Path-Selection-using-BGP-Routing)​を参照してください。

このシナリオでは、VPN ゲートウェイは VPN-1 Tunnel-1、VPN-1 Tunnel-2、VPN-2 Tunnel-1、VPN-2 Tunnel-2 の順に優先するように設定されています。 この設定により、VPN の接続で問題が発生した場合に別のトンネル、および別の VPN への自動フェールオーバーが実現されます。これによって Anypoint VPN ソリューションの弾力性と堅牢性が高まります。

高可用性 VPN 接続では、VPN-1 でエラーが発生した場合に備えて冗長性のあるスタンバイ接続として機能するように VPN-2 を確立する静的ルーティングもサポートしています。

## [](#関連情報)関連情報

- [Anypoint VPN 接続の作成](https://docs.mulesoft.com/jp/cloudhub/vpn-create-arm)
- [Anypoint VPN のダウンタイムリスク](https://docs.mulesoft.com/jp/cloudhub/vpn-downtime-risk)
- [Using Redundant Site-to-Site VPN Connections to Provide Failover (冗長性のあるサイト間 VPN 接続を使用したフェールオーバーの実現)](https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-redundant-connection.html)
- [Continue to Have Redundant Pair of VPNs as Well (VPN の冗長なペアの継続的な使用)](https://docs.aws.amazon.com/vpn/latest/s2svpn/disaster-recovery-resiliency.html)
- [How to Calculate VPC and VPN License Requirements (VPC および VPN ライセンス要件の計算方法)](https://help.mulesoft.com/s/article/How-to-Calculate-VPC-and-VPN-License-Requirements)